import Link from "next/link";
import Image from "next/image";
import { getPublishedBlogs, BlogPost } from "@/lib/blog";
import { Calendar, Clock, ChevronRight, ArrowRight } from "lucide-react";

export default async function LatestBlogsSection() {
  const allPosts = await getPublishedBlogs();
  const posts = allPosts.slice(0, 3);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 lg:py-20 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-muted-foreground mb-2">
              Compliance hub
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium font-sans text-foreground tracking-[-0.02em]">
              Latest tax insights and guides
            </h2>
            <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
              Recent CGST notifications, GSTR-2B filing procedures, and
              practical guidance on preventing ITC mismatches.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-brand hover:underline underline-offset-4 self-start md:self-auto shrink-0"
          >
            <span>Explore all articles</span>
            <ArrowRight className="h-4 w-4 stroke-[1.5]" />
          </Link>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post: BlogPost) => (
            <article
              key={post.id}
              className="group flex flex-col bg-card border border-border hover:border-border-strong rounded-2xl overflow-hidden shadow-[var(--shadow-xs)] transition-colors duration-150"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block relative overflow-hidden aspect-video bg-surface-deep border-b border-border"
              >
                {post.featuredImage ? (
                  <Image
                    src={post.featuredImage}
                    alt={post.featuredImageAlt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-xs font-mono text-muted-foreground">
                      {post.category || "TaxSolver"}
                    </span>
                  </div>
                )}
                {post.category && (
                  <span className="absolute top-3 left-3 bg-card border border-border text-[11px] font-mono font-medium px-2 py-0.5 rounded-md text-foreground">
                    {post.category}
                  </span>
                )}
              </Link>

              <div className="flex-1 p-5 sm:p-6 flex flex-col">
                <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 stroke-[1.5]" />
                    {post.publishDate}
                  </span>
                  {post.readingTime && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 stroke-[1.5]" />
                      {post.readingTime} min
                    </span>
                  )}
                </div>

                <h3 className="text-base font-medium text-foreground line-clamp-2 group-hover:text-brand transition-colors duration-150 mb-2 leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="text-[13px] text-text-secondary line-clamp-3 leading-relaxed mb-6">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground truncate">
                    By {post.author}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline underline-offset-4 shrink-0"
                  >
                    <span>Read</span>
                    <ChevronRight className="h-3.5 w-3.5 stroke-[1.5]" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
