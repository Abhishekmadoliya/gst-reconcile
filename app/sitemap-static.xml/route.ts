import { NextResponse } from "next/server";

export const dynamic = "force-static";

interface StaticPageEntry {
  path: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

export async function GET() {
  const staticPages: StaticPageEntry[] = [
    { path: "", lastmod: "2026-11-26", changefreq: "weekly", priority: "1.0" },
    { path: "pricing", lastmod: "2026-11-26", changefreq: "weekly", priority: "0.95" },
    { path: "gst-reconciliation-software", lastmod: "2026-11-26", changefreq: "weekly", priority: "0.9" },
    { path: "gstr-2b-reconciliation", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.9" },
    { path: "drc-01c-notice", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.85" },
    { path: "free-tools", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.85" },
    { path: "free-tools/offline-reconciliation", lastmod: "2026-11-26", changefreq: "weekly", priority: "0.9" },
    { path: "free-tools/itc-calculator", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.8" },
    { path: "invoice-generator", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.85" },
    { path: "gst-due-date-calendar", lastmod: "2026-11-26", changefreq: "weekly", priority: "0.85" },
    { path: "gst-late-fee-calculator", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.8" },
    { path: "integrations", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.75" },
    { path: "integrations/tally", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.8" },
    { path: "integrations/zoho-books", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.75" },
    { path: "integrations/busy-accounting", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.75" },
    { path: "integrations/marg-erp", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.75" },
    { path: "integrations/sap", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.75" },
    { path: "compare", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.75" },
    { path: "compare/cleartax-vs-taxsolver", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.8" },
    { path: "compare/expressgst-vs-taxsolver", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.8" },
    { path: "compare/ledgers-vs-taxsolver", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.8" },
    { path: "reports/gst-reconciliation-benchmark-2026", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.8" },
    { path: "about-us", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.6" },
    { path: "contact-us", lastmod: "2026-11-26", changefreq: "monthly", priority: "0.6" },
    { path: "privacy-policy", lastmod: "2026-11-26", changefreq: "yearly", priority: "0.4" },
    { path: "terms-of-service", lastmod: "2026-11-26", changefreq: "yearly", priority: "0.4" },
  ];

  const urlsXml = staticPages
    .map((page) => {
      const url = `https://taxsolver.in/${page.path}`.replace(/\/$/, "");
      return `
  <url>
    <loc>${url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
