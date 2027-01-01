import { describe, expect, it, vi } from "vitest";

vi.mock("../firebase", () => ({
  db: {},
}));

vi.mock("next/cache", () => ({
  unstable_cache: <T extends (...args: never[]) => unknown>(fn: T) => fn,
}));

import {
  normalizeBlogAuthor,
  normalizeBlogCanonical,
  normalizeBlogPost,
  processBlogContentWithToc,
  sanitizeBlogHtml,
} from "../blog";

describe("blog normalization helpers", () => {
  it("normalizes placeholder and typo author strings", () => {
    expect(normalizeBlogAuthor("Author")).toBe("Abhishek Madoliya");
    expect(normalizeBlogAuthor("Authoe")).toBe("Abhishek Madoliya");
    expect(normalizeBlogAuthor("Abhishek madoliya")).toBe("Abhishek Madoliya");
    expect(normalizeBlogAuthor("Abhishek")).toBe("Abhishek Madoliya");
    expect(normalizeBlogAuthor("CA Officer")).toBe("TaxSolver Compliance Editorial Team");
    expect(normalizeBlogAuthor("Jane Doe")).toBe("Jane Doe");
  });

  it("forces www https canonicals for taxsolver.in URLs", () => {
    expect(
      normalizeBlogCanonical("my-post", "http://taxsolver.in/blog/my-post")
    ).toBe("https://www.taxsolver.in/blog/my-post");
    expect(
      normalizeBlogCanonical("my-post", "https://taxsolver.in/blog/my-post/")
    ).toBe("https://www.taxsolver.in/blog/my-post");
    expect(normalizeBlogCanonical("my-post", undefined)).toBe(
      "https://www.taxsolver.in/blog/my-post"
    );

    const normalized = normalizeBlogPost({
      id: "1",
      title: "Test Post",
      slug: "my-post",
      excerpt: "Excerpt",
      content: "",
      status: "Published",
      publishDate: "2026-11-26",
      author: "Authoe",
      views: 0,
      canonicalUrl: "http://taxsolver.in/blog/my-post",
      ctaButtonLink: "https://www.taxsolver.in/free-tools/offline-reconciliation",
    });
    expect(normalized.author).toBe("Abhishek Madoliya");
    expect(normalized.canonicalUrl).toBe("https://www.taxsolver.in/blog/my-post");
    expect(normalized.ctaButtonLink).toBe("/free-tools/offline-reconciliation");
  });

  it("strips duplicate H1s, empty H2s, and upgrades internal/portal http links", () => {
    const rawHtml = `
      <h1>Duplicate Blog Title</h1>
      <p><em>Reading time: 9 min</em></p>
      <h2>Section One</h2>
      <p>Check <a target="_blank" rel="nofollow" href="http://TaxSolver.in">TaxSolver</a> and <a href="http://gst.gov.in">GST Portal</a>.</p>
      <h2>   </h2>
      <h1>Sub Section</h1>
    `;
    const sanitized = sanitizeBlogHtml(rawHtml, "Duplicate Blog Title");
    expect(sanitized).not.toContain("<h1");
    expect(sanitized).toContain('href="https://www.taxsolver.in/"');
    expect(sanitized).toContain('href="https://gst.gov.in"');
    expect(sanitized).toContain("<h2>Sub Section</h2>");

    const { contentWithIds, headings } = processBlogContentWithToc(
      rawHtml,
      "Duplicate Blog Title"
    );
    expect(headings).toEqual([
      { text: "Section One", id: "section-0" },
      { text: "Sub Section", id: "section-1" },
    ]);
    expect(contentWithIds).toContain('<h2 id="section-0">Section One</h2>');
    expect(contentWithIds).toContain('<h2 id="section-1">Sub Section</h2>');
  });
});
