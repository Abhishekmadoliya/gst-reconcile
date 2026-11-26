/**
 * Maintenance script to update the `author` field across all documents in the
 * Firestore `blogs` collection.
 *
 * Usage:
 *   Dry-run (read-only preview):
 *     node scripts/update-blog-authors.mjs
 *
 *   Apply updates to Firestore:
 *     node scripts/update-blog-authors.mjs --apply
 *
 *   Optional custom author / Firebase Email+Password auth (if Firestore rules require auth):
 *     node scripts/update-blog-authors.mjs --apply --author="Abhishek Madoliya" --email="admin@taxsolver.in" --password="your-password"
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import {
  collection,
  getDocs,
  getFirestore,
  doc,
  writeBatch,
  terminate,
} from "firebase/firestore";

const DEFAULT_AUTHOR = "Abhishek Madoliya";
const BATCH_LIMIT = 400;

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const raw = fs.readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function parseArgs(argv) {
  const options = {
    apply: false,
    help: false,
    author: DEFAULT_AUTHOR,
    email: process.env.FIREBASE_ADMIN_EMAIL || "",
    password: process.env.FIREBASE_ADMIN_PASSWORD || "",
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--apply") {
      options.apply = true;
    } else if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg.startsWith("--author=")) {
      options.author = arg.slice("--author=".length).trim() || DEFAULT_AUTHOR;
    } else if (arg === "--author" && argv[i + 1]) {
      options.author = argv[++i].trim() || DEFAULT_AUTHOR;
    } else if (arg.startsWith("--email=")) {
      options.email = arg.slice("--email=".length).trim();
    } else if (arg === "--email" && argv[i + 1]) {
      options.email = argv[++i].trim();
    } else if (arg.startsWith("--password=")) {
      options.password = arg.slice("--password=".length);
    } else if (arg === "--password" && argv[i + 1]) {
      options.password = argv[++i];
    }
  }

  return options;
}

function printHelp() {
  console.log(`
Update Blog Authors in Firestore ('blogs' collection)

Options:
  --apply               Write updates to Firestore (default is read-only dry-run)
  --author="<name>"     Target author string (default: "${DEFAULT_AUTHOR}")
  --email="<email>"     Optional Firebase Auth email if write rules require login
  --password="<pass>"   Optional Firebase Auth password
  -h, --help            Show this help message
`);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const rootDir = process.cwd();
  loadEnvFile(path.join(rootDir, ".env.local"));
  loadEnvFile(path.join(rootDir, ".env"));

  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    throw new Error(
      "Missing NEXT_PUBLIC_FIREBASE_API_KEY or NEXT_PUBLIC_FIREBASE_PROJECT_ID in .env.local / environment."
    );
  }

  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  const db = getFirestore(app);

  if (options.email && options.password) {
    const auth = getAuth(app);
    await signInWithEmailAndPassword(auth, options.email, options.password);
    console.log(`Authenticated with Firebase Auth as ${options.email}`);
  }

  try {
    const snapshot = await getDocs(collection(db, "blogs"));
    const pendingUpdates = [];

    console.log(
      `Found ${snapshot.size} total document(s) in 'blogs' (mode: ${options.apply ? "APPLY" : "DRY-RUN"}).`
    );

    snapshot.forEach((snapDoc) => {
      const data = snapDoc.data();
      const currentAuthor = typeof data.author === "string" ? data.author : "";
      const needsUpdate = currentAuthor !== options.author;
      const slugOrId = data.slug || snapDoc.id;
      const status = data.status || "Unknown";

      console.log(
        `- [${status}] ${slugOrId} (id=${snapDoc.id}): author="${currentAuthor}" -> ${
          needsUpdate ? `UPDATE to "${options.author}"` : "already matches"
        }`
      );

      if (needsUpdate) {
        pendingUpdates.push({ id: snapDoc.id, slug: slugOrId, currentAuthor });
      }
    });

    if (pendingUpdates.length === 0) {
      console.log(`All blog documents already have author="${options.author}".`);
      return;
    }

    if (!options.apply) {
      console.log(
        `\nDry-run complete: ${pendingUpdates.length} document(s) would be updated. Re-run with --apply to write changes.`
      );
      return;
    }

    for (let i = 0; i < pendingUpdates.length; i += BATCH_LIMIT) {
      const chunk = pendingUpdates.slice(i, i + BATCH_LIMIT);
      const batch = writeBatch(db);
      for (const item of chunk) {
        batch.update(doc(db, "blogs", item.id), { author: options.author });
      }
      await batch.commit();
      console.log(
        `Committed batch ${Math.floor(i / BATCH_LIMIT) + 1} (${chunk.length} document(s)).`
      );
    }

    console.log(
      `\nDone: updated author="${options.author}" on ${pendingUpdates.length} blog document(s).`
    );
  } catch (err) {
    if (err && typeof err === "object" && "code" in err && err.code === "permission-denied") {
      console.error(
        "\nFirestore write failed with permission-denied. Pass CMS credentials with --email and --password, or update Firestore rules/use Admin SDK."
      );
    }
    throw err;
  } finally {
    await terminate(db);
  }
}

main().catch((err) => {
  console.error("Script failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
