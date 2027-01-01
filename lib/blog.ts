import { collection, query, where, getDocs, limit, doc, updateDoc, increment } from "firebase/firestore";
import { unstable_cache } from "next/cache";
import { db } from "./firebase";

export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  category?: string;
  tags?: string;
  status: string;
  publishDate: string;
  updatedAt?: string;
  author: string;
  views: number;
  readingTime?: number;
  wordCount?: number;
  seoTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  canonicalUrl?: string;
  ogImage?: string;
  faqs?: BlogFAQ[];
  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
  ctaButtonLink?: string;
  tableOfContentsToggle?: boolean;
  breadcrumbToggle?: boolean;
  socialShareToggle?: boolean;
  articleSchema?: string;
}

const DEFAULT_EDITORIAL_AUTHOR = "Abhishek Madoliya";
const ADVISORY_TEAM_AUTHOR = "TaxSolver Compliance Editorial Team";

/**
 * Replace placeholder, typo, or inconsistent CMS author strings with verified editorial attribution.
 */
export function normalizeBlogAuthor(author?: string): string {
  const trimmed = (author || "").trim();
  if (!trimmed) return DEFAULT_EDITORIAL_AUTHOR;

  const lower = trimmed.toLowerCase();
  if (
    lower === "author" ||
    lower === "authoe" ||
    lower === "admin" ||
    lower === "editor" ||
    lower === "staff" ||
    lower === "guest" ||
    lower === "abhishek" ||
    lower === "abhishek madoliya"
  ) {
    return DEFAULT_EDITORIAL_AUTHOR;
  }

  if (lower === "ca officer" || lower === "taxsolver" || lower === "taxsolver team") {
    return ADVISORY_TEAM_AUTHOR;
  }

  return trimmed;
}

/**
 * Enforce HTTPS www canonical URLs on www.taxsolver.in regardless of legacy apex/http values stored in CMS.
 */
export function normalizeBlogCanonical(slug: string, canonicalUrl?: string): string {
  const defaultCanonical = `https://www.taxsolver.in/blog/${slug}`;
  const raw = (canonicalUrl || "").trim();
  if (!raw) return defaultCanonical;

  try {
    const parsed = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    if (/^(?:www\.)?taxsolver\.in$/i.test(parsed.hostname)) {
      const cleanPath = parsed.pathname.replace(/\/+$/, "") || `/blog/${slug}`;
      return `https://www.taxsolver.in${cleanPath}`;
    }
    parsed.protocol = "https:";
    return parsed.toString();
  } catch {
    return defaultCanonical;
  }
}

function stripTags(raw: string): string {
  return raw.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}

/**
 * Clean legacy CMS HTML quirks: duplicate H1 headings, empty H2 placeholders,
 * non-HTTPS links to trusted portals/taxsolver.in, and duplicate reading-time lines.
 */
export function sanitizeBlogHtml(html: string, postTitle: string): string {
  if (!html) return "";

  let cleaned = html;

  // Normalize internal links from http/apex taxsolver.in -> https://www.taxsolver.in and remove rel="nofollow"/target on internal links
  cleaned = cleaned.replace(
    /<a\b([^>]*?)href=["']https?:\/\/(?:www\.)?taxsolver\.in([^"']*)["']([^>]*)>/gi,
    (_match, before: string, pathPart: string, after: string) => {
      const normalizedPath = pathPart || "/";
      const attrs = `${before} ${after}`
        .replace(/\btarget=["']_blank["']/gi, "")
        .replace(/\brel=["'][^"']*["']/gi, "")
        .replace(/\s+/g, " ")
        .trim();
      return `<a ${attrs ? `${attrs} ` : ""}href="https://www.taxsolver.in${normalizedPath}">`;
    }
  );

  // Upgrade trusted official portal & partner http:// links to https://
  cleaned = cleaned.replace(
    /href=["']http:\/\/(gst\.gov\.in|www\.gst\.gov\.in|ewaybillgst\.gov\.in|sandbox\.co\.in|www\.sandbox\.co\.in)([^"']*)["']/gi,
    (_match, domain: string, rest: string) => `href="https://${domain.toLowerCase()}${rest}"`
  );

  // Remove redundant embedded "Reading time: X min" line occasionally pasted from drafts
  cleaned = cleaned.replace(/^\s*(?:<p>\s*)?<em>\s*Reading time:\s*\d+\s*min\s*<\/em>(?:\s*<\/p>)?/i, "");

  // Handle embedded H1 headings inside Tiptap body HTML (dedupe top/title H1 or demote inner H1s to H2)
  const normalizedTitle = stripTags(postTitle).toLowerCase();
  let h1Index = 0;
  cleaned = cleaned.replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi, (_full, inner: string, offset: number) => {
    const innerText = stripTags(inner);
    if (!innerText) return "";
    const lowerInner = innerText.toLowerCase();
    const isLeadingHeading = h1Index === 0 && offset < 200;
    const isTitleMatch =
      lowerInner === normalizedTitle ||
      (lowerInner.length >= 15 && normalizedTitle.includes(lowerInner)) ||
      (normalizedTitle.length >= 15 && lowerInner.includes(normalizedTitle));
    h1Index++;
    return isLeadingHeading || isTitleMatch ? "" : `<h2>${inner}</h2>`;
  });

  // Remove any leading reading-time line that may now sit right after stripped H1
  cleaned = cleaned.replace(/^\s*<p>\s*<em>\s*Reading time:\s*\d+\s*min\s*<\/em>\s*<\/p>/i, "");

  // Remove empty headings (<h2 id="..."></h2> or <h2>&nbsp;</h2>)
  cleaned = cleaned.replace(
    /<h([1-6])\b[^>]*>(?:\s|&nbsp;|\u00a0|<br\s*\/?>|<span[^>]*>\s*<\/span>)*<\/h\1>/gi,
    ""
  );

  return cleaned;
}

/**
 * Sanitize blog body HTML and extract Table of Contents headings with stable anchor IDs.
 */
export function processBlogContentWithToc(
  html: string,
  postTitle: string
): { contentWithIds: string; headings: { text: string; id: string }[] } {
  const cleaned = sanitizeBlogHtml(html, postTitle);
  const headings: { text: string; id: string }[] = [];
  let idx = 0;

  const contentWithIds = cleaned.replace(
    /<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi,
    (full, attrs: string, inner: string) => {
      const text = stripTags(inner);
      if (!text) return "";
      const id = `section-${idx}`;
      idx++;
      headings.push({ text, id });
      const cleanAttrs = attrs.replace(/\bid=["'][^"']*["']/gi, "").trim();
      return `<h2 id="${id}"${cleanAttrs ? ` ${cleanAttrs}` : ""}>${inner}</h2>`;
    }
  );

  return { contentWithIds, headings };
}

export function normalizeBlogPost(post: BlogPost): BlogPost {
  const trimmedCta = post.ctaButtonLink?.trim();
  const normalizedCtaLink = trimmedCta
    ? trimmedCta.replace(/^https?:\/\/(?:www\.)?taxsolver\.in/i, "") || "/"
    : undefined;
  return {
    ...post,
    author: normalizeBlogAuthor(post.author),
    canonicalUrl: normalizeBlogCanonical(post.slug, post.canonicalUrl),
    ctaButtonLink: normalizedCtaLink,
  };
}

async function fetchPublishedBlogsFromFirestore(): Promise<BlogPost[]> {
  try {
    const q = query(
      collection(db, "blogs"),
      where("status", "==", "Published")
    );

    const querySnapshot = await getDocs(q);
    const blogs: BlogPost[] = [];
    querySnapshot.forEach((snapshotDoc) => {
      const raw = { id: snapshotDoc.id, ...snapshotDoc.data() } as BlogPost;
      blogs.push(normalizeBlogPost(raw));
    });

    blogs.sort((a, b) => {
      const dateA = new Date(a.publishDate).getTime() || 0;
      const dateB = new Date(b.publishDate).getTime() || 0;
      return dateB - dateA;
    });

    return blogs;
  } catch (error) {
    console.error("Error fetching published blogs from Firestore:", error);
    return [];
  }
}

const getCachedPublishedBlogs = unstable_cache(
  fetchPublishedBlogsFromFirestore,
  ["published-blogs"],
  { revalidate: 300, tags: ["blogs"] }
);

/**
 * Fetch all published blogs (cached for 5 minutes for fast static/ISR responses).
 */
export async function getPublishedBlogs(): Promise<BlogPost[]> {
  const posts = await getCachedPublishedBlogs();
  return posts.map(normalizeBlogPost);
}

async function fetchBlogBySlugFromFirestore(slug: string): Promise<BlogPost | null> {
  try {
    const q = query(
      collection(db, "blogs"),
      where("slug", "==", slug),
      limit(1)
    );

    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
      return null;
    }

    const snapshotDoc = querySnapshot.docs[0]!;
    const post = { id: snapshotDoc.id, ...snapshotDoc.data() } as BlogPost;
    if (post.status && post.status !== "Published") {
      return null;
    }
    return normalizeBlogPost(post);
  } catch (error) {
    console.error(`Error fetching blog by slug "${slug}" from Firestore:`, error);
    return null;
  }
}

const getCachedBlogBySlug = unstable_cache(
  fetchBlogBySlugFromFirestore,
  ["blog-by-slug"],
  { revalidate: 300, tags: ["blogs"] }
);

/**
 * Fetch a single published blog by slug (cached for 5 minutes).
 */
export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const post = await getCachedBlogBySlug(slug);
  return post ? normalizeBlogPost(post) : null;
}

/**
 * Increment the views counter for a blog post (invoked from client tracker).
 */
export async function incrementBlogViews(postId: string): Promise<void> {
  try {
    const postRef = doc(db, "blogs", postId);
    await updateDoc(postRef, {
      views: increment(1),
    });
  } catch (error) {
    console.error(`Error incrementing views for post "${postId}":`, error);
  }
}
