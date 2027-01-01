import { NextResponse } from "next/server";
import { getPublishedBlogs } from "@/lib/blog";

export const revalidate = 3600;

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toIsoDate(dateStr?: string): string {
  if (!dateStr) return "2026-11-26";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return "2026-11-26";
  return parsed.toISOString().split("T")[0];
}

export async function GET() {
  try {
    const posts = await getPublishedBlogs();
    const latestPostDate = posts.length > 0 ? toIsoDate(posts[0].publishDate) : "2026-11-26";

    const urlsXml = posts
      .filter((post) => Boolean(post.slug))
      .map((post) => {
        const lastmod = toIsoDate(post.publishDate);
        const loc = escapeXml(`https://www.taxsolver.in/blog/${post.slug}`);
        return `
  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
      })
      .join("");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.taxsolver.in/blog</loc>
    <lastmod>${latestPostDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>${urlsXml}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=18000",
    },
  });
  } catch (error) {
    console.error("Error generating blogs.xml sitemap:", error);
    return new NextResponse("Error generating sitemap", { status: 500 });
  }
}
