"use client";

import { useEffect } from "react";
import { incrementBlogViews } from "@/lib/blog";

export default function BlogViewTracker({ postId }: { postId: string }) {
  useEffect(() => {
    const storageKey = `blog-viewed-${postId}`;
    try {
      if (sessionStorage.getItem(storageKey)) return;
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // Ignore storage access errors
    }
    void incrementBlogViews(postId);
  }, [postId]);

  return null;
}
