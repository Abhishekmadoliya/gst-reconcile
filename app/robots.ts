import type { MetadataRoute } from "next";

const DISALLOWED_PATHS = [
  "/dashboard/",
  "/api/",
  "/checkout/",
  "/onboarding/",
  "/login",
  "/register",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended"],
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: "https://www.taxsolver.in/sitemap.xml",
  };
}
