import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBlogBySlug, getPublishedBlogs, processBlogContentWithToc } from "@/lib/blog";
import BlogViewTracker from "@/components/blog/BlogViewTracker";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection, { getServiceKeysForBlog } from "@/components/seo/RelatedServicesSection";
import { buildOgImage, DEFAULT_OG_IMAGE_URL } from "@/lib/seo";
import {
  Calendar,
  User,
  Clock,
  ArrowLeft,
  Bookmark,
  Share2,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  ExternalLink,
  MessageSquare,
  Wrench,
  FileSpreadsheet,
  Calculator,
  Scale,
  Sparkles,
} from "lucide-react";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getPublishedBlogs();
  return posts.filter((p) => Boolean(p.slug)).map((p) => ({ slug: p.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate SEO Metadata on the server
 */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | TaxSolver",
      robots: { index: false, follow: true },
    };
  }

  const title = post.seoTitle || `${post.title} | TaxSolver Blog`;
  const description = post.metaDescription || post.excerpt;
  const canonicalUrl = post.canonicalUrl || `https://www.taxsolver.in/blog/${post.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: canonicalUrl,
      siteName: "TaxSolver",
      locale: "en_IN",
      publishedTime: post.publishDate,
      authors: [post.author],
      images: post.ogImage
        ? [buildOgImage(post.title, post.ogImage)]
        : post.featuredImage
          ? [buildOgImage(post.title, post.featuredImage)]
          : [buildOgImage(post.title)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.ogImage
        ? [post.ogImage]
        : post.featuredImage
          ? [post.featuredImage]
          : [DEFAULT_OG_IMAGE_URL],
    },
  };
}

function parseCustomSchema(raw?: string): Record<string, unknown> | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getPublishedBlogs();
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const { contentWithIds, headings } = processBlogContentWithToc(post.content, post.title);

  const canonicalUrl = post.canonicalUrl || `https://www.taxsolver.in/blog/${post.slug}`;
  const postUrl = encodeURIComponent(canonicalUrl);
  const postTitle = encodeURIComponent(post.title);
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${postUrl}&text=${postTitle}`;
  const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${postUrl}`;
  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${postTitle}%20${postUrl}`;

  const customArticleSchema = parseCustomSchema(post.articleSchema);
  const defaultArticleSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    headline: post.title,
    genre: post.category || "Taxation",
    publisher: {
      "@type": "Organization",
      name: "TaxSolver",
      logo: {
        "@type": "ImageObject",
        url: "https://www.taxsolver.in/logo.png",
      },
    },
    url: canonicalUrl,
    datePublished: post.publishDate,
    dateModified: post.updatedAt || post.publishDate,
    author: {
      "@type": "Person",
      name: post.author,
      url: "https://www.taxsolver.in/about-us",
      jobTitle: "GST Compliance & Tax Technology Specialist",
      worksFor: {
        "@type": "Organization",
        name: "TaxSolver",
        url: "https://www.taxsolver.in",
      },
    },
    description: post.excerpt,
    isAccessibleForFree: true,
  };

  if (post.seoTitle) defaultArticleSchema.alternativeHeadline = post.seoTitle;
  if (post.featuredImage) defaultArticleSchema.image = post.featuredImage;
  if (post.tags) defaultArticleSchema.keywords = post.tags;
  if (post.wordCount) defaultArticleSchema.wordCount = post.wordCount;

  const finalArticleSchema = customArticleSchema || defaultArticleSchema;

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200">
      <BlogViewTracker postId={post.id} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Blog", url: "https://www.taxsolver.in/blog" },
          { name: post.title, url: `https://www.taxsolver.in/blog/${post.slug}` },
        ]}
      />

      {/* Blog Article Wrap */}
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        {/* Breadcrumb Navigation */}
        {post.breadcrumbToggle !== false && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1 text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-8"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link
              href="/blog"
              className="hover:text-foreground transition-colors"
            >
              Blog
            </Link>
            {post.category && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="text-muted-foreground/80">
                  {post.category}
                </span>
              </>
            )}
          </nav>
        )}

        {/* Back Link */}
        <div className="mb-6 text-left">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Blog listing
          </Link>
        </div>

        {/* Article Header */}
        <header className="max-w-3xl text-left mb-8">
          {post.category && (
            <span className="inline-block bg-primary/5 border border-primary/20 text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded text-primary mb-3">
              {post.category}
            </span>
          )}
          <h1 className="text-3xl md:text-5xl font-semibold font-sans tracking-tight leading-tight mb-4 text-foreground">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-[11px] text-muted-foreground font-semibold pt-2 border-t border-border/40">
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-muted-foreground/80" />
              By <strong className="text-foreground">{post.author}</strong>
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {post.publishDate}
            </span>
            {post.readingTime && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTime} min read
              </span>
            )}
          </div>
        </header>

        {/* Featured Image */}
        {post.featuredImage && (
          <div className="relative aspect-video max-w-5xl rounded-xl overflow-hidden border border-border/60 mb-10 shadow-sm">
            <Image
              src={post.featuredImage}
              alt={post.featuredImageAlt || post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        )}

        {/* Mobile Collapsible Table of Contents */}
        {post.tableOfContentsToggle !== false && headings.length > 0 && (
          <details className="lg:hidden mb-8 border border-border/80 bg-card/40 rounded-xl p-4 text-left group">
            <summary className="text-xs font-semibold uppercase tracking-wider text-foreground flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span>Table of Contents</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
            </summary>
            <nav
              aria-label="Article sections"
              className="mt-3 pt-3 border-t border-border/40 space-y-2"
            >
              {headings.map((heading) => (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  className="block text-xs text-muted-foreground hover:text-primary"
                >
                  {heading.text}
                </a>
              ))}
            </nav>
          </details>
        )}

        {/* Main Content Layout Grid */}
        <div className="grid lg:grid-cols-[1fr_300px] gap-12 items-start">
          {/* Main Article Body */}
          <div className="min-w-0">
            <div
              className="blog-content prose dark:prose-invert max-w-none text-left"
              dangerouslySetInnerHTML={{ __html: contentWithIds }}
            />

            {/* Custom CTA Box */}
            {post.ctaTitle && (
              <div className="mt-12 p-6 md:p-8 rounded-xl border border-primary/20 bg-card/60 relative overflow-hidden text-left shadow-md">
                <div className="absolute inset-0 bg-[radial-gradient(circle_250px_at_right_bottom,rgba(16,185,129,0.05),transparent)]"></div>
                <div className="relative max-w-xl">
                  <span className="inline-flex items-center gap-1 text-[9px] uppercase font-bold tracking-widest text-primary mb-2">
                    <Bookmark className="h-3 w-3" />
                    Special Resource
                  </span>
                  <h2 className="text-lg md:text-xl font-bold mb-2">
                    {post.ctaTitle}
                  </h2>
                  <p className="text-xs text-muted-foreground leading-normal mb-6">
                    {post.ctaDescription}
                  </p>
                  <Link
                    href={post.ctaButtonLink || "/register"}
                    className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/95 transition-colors"
                  >
                    {post.ctaButtonText || "Get Started"}
                    <ArrowUpRight className="h-3.5 w-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* E-E-A-T Author Trust Box */}
            <div className="mt-12 p-6 rounded-xl border border-border bg-card/40 flex items-start gap-4 text-left shadow-xs">
              <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-lg shrink-0">
                {post.author ? post.author.charAt(0).toUpperCase() : "T"}
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground">
                    Written by{" "}
                    <Link href="/about-us" className="hover:text-primary underline decoration-border underline-offset-4">
                      {post.author}
                    </Link>
                  </h2>
                  <span className="text-[10px] bg-primary/10 text-primary font-semibold px-2 py-0.5 rounded">
                    Statutory Reference Reviewed
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Published by the{" "}
                  <Link href="/about-us" className="text-primary hover:underline font-medium">
                    TaxSolver Compliance Editorial Group
                  </Link>
                  . Statutory thresholds, interest rules, and filing procedures are cross-checked against CBIC notifications, the CGST Act, 2017, and GST portal circulars.
                </p>
                <p className="text-[11px] text-muted-foreground/90 leading-relaxed pt-1 border-t border-border/50">
                  <strong>Editorial Note:</strong> Articles on TaxSolver are provided for educational and compliance workflow reference only and do not constitute formal legal or tax representation. Always review case-specific GST demands or adjudications with a qualified practitioner.
                </p>
              </div>
            </div>

            {/* Mobile Free Tools Card */}
            <div className="lg:hidden mt-8 border border-border/80 bg-card/40 rounded-xl p-5 text-left space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Free GST Compliance Tools
              </h2>
              <div className="grid sm:grid-cols-2 gap-2 text-xs">
                <Link
                  href="/free-tools/offline-reconciliation"
                  className="p-2.5 rounded-lg border border-border bg-background hover:border-primary/40"
                >
                  <p className="font-semibold">Free 2B Matcher</p>
                  <p className="text-[10px] text-muted-foreground">
                    Stateless GSTR-2B check
                  </p>
                </Link>
                <Link
                  href="/free-tools/itc-calculator"
                  className="p-2.5 rounded-lg border border-border bg-background hover:border-primary/40"
                >
                  <p className="font-semibold">ITC Mismatch Calc</p>
                  <p className="text-[10px] text-muted-foreground">
                    Rule 88D penalty diagnostic
                  </p>
                </Link>
                <Link
                  href="/gst-late-fee-calculator"
                  className="p-2.5 rounded-lg border border-border bg-background hover:border-primary/40"
                >
                  <p className="font-semibold">Late Fee Calculator</p>
                  <p className="text-[10px] text-muted-foreground">
                    Section 47 &amp; 50 interest
                  </p>
                </Link>
                <Link
                  href="/drc-01c-notice"
                  className="p-2.5 rounded-lg border border-border bg-background hover:border-primary/40"
                >
                  <p className="font-semibold">DRC-01C Reply Guide</p>
                  <p className="text-[10px] text-muted-foreground">
                    7-day statutory workflow
                  </p>
                </Link>
              </div>
              <Link
                href="/gst-reconciliation-software"
                className="flex items-center justify-between p-2.5 rounded-lg border border-primary/25 bg-primary/5 hover:border-primary/50 text-xs font-semibold text-primary transition-colors"
              >
                <span>Automated GST Reconciliation Software</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>

            {/* FAQ Section */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-16 border-t border-border/60 pt-12 text-left">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-muted-foreground" />
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {post.faqs.map((faq, index) => (
                    <div
                      key={`faq-${index}`}
                      className="border border-border/80 bg-card/30 rounded-lg p-5 shadow-sm"
                    >
                      <h3 className="text-xs uppercase font-semibold text-foreground mb-2 flex gap-1.5">
                        <span>Q:</span>
                        <span>{faq.question}</span>
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed pl-4 border-l border-border">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contextual CA-Assisted Services */}
            <RelatedServicesSection
              compact
              className="mt-12"
              title="Need CA-Assisted Help With This?"
              subtitle="Our tax specialists handle filings, registrations, refunds, and notice replies alongside TaxSolver software."
              serviceKeys={getServiceKeysForBlog({
                slug: post.slug,
                category: post.category,
                title: post.title,
              })}
            />

            {/* Related Articles for Internal Linking */}
            {relatedPosts.length > 0 && (
              <section className="mt-16 border-t border-border/60 pt-12 text-left">
                <h2 className="text-xl font-bold mb-6">
                  Related Compliance Guides
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/blog/${rel.slug}`}
                      className="p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex flex-col justify-between group"
                    >
                      <div>
                        {rel.category && (
                          <span className="text-[9px] font-bold uppercase tracking-wider text-primary">
                            {rel.category}
                          </span>
                        )}
                        <h3 className="text-xs font-bold text-foreground mt-1 line-clamp-2 group-hover:text-primary">
                          {rel.title}
                        </h3>
                        <p className="text-[11px] text-muted-foreground mt-1.5 line-clamp-2">
                          {rel.excerpt}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-primary mt-3 inline-flex items-center gap-0.5">
                        Read Guide <ChevronRight className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Desktop Sidebar (Table of Contents, Social Share & Tools) */}
          <aside className="sticky top-24 space-y-8 hidden lg:block text-left">
            {post.tableOfContentsToggle !== false && headings.length > 0 && (
              <div className="border border-border/80 bg-card/30 rounded-xl p-5 shadow-sm">
                <h2 className="text-[10px] font-semibold uppercase tracking-wider text-foreground border-b border-border/40 pb-2 mb-4">
                  Table of Contents
                </h2>
                <nav aria-label="Table of Contents" className="space-y-2">
                  {headings.map((heading) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      className="block text-[11px] text-muted-foreground hover:text-primary leading-normal hover:translate-x-0.5 transition-colors"
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {post.socialShareToggle !== false && (
              <div className="border border-border/80 bg-card/30 rounded-xl p-5 shadow-sm">
                <h2 className="text-[10px] font-semibold uppercase tracking-wider text-foreground border-b border-border/40 pb-2 mb-4 flex items-center gap-1.5">
                  <Share2 className="h-3.5 w-3.5" />
                  Share This Article
                </h2>
                <div className="flex gap-2">
                  <a
                    href={twitterShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                    className="flex-1 inline-flex items-center justify-center p-2 rounded-md border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    title="Share on X / Twitter"
                  >
                    <svg
                      className="h-3.5 w-3.5 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href={linkedinShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                    className="flex-1 inline-flex items-center justify-center p-2 rounded-md border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    title="Share on LinkedIn"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    href={whatsappShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on WhatsApp"
                    className="flex-1 inline-flex items-center justify-center p-2 rounded-md border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    title="Share on WhatsApp"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* Free GST Compliance Tools Sidebar Widget */}
            <div className="border border-border/80 bg-card/40 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-1.5 border-b border-border/40 pb-2">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <h2 className="text-[10px] font-semibold uppercase tracking-wider text-foreground">
                  Free GST Compliance Tools
                </h2>
              </div>

              <div className="space-y-2 text-xs">
                <Link
                  href="/free-tools/offline-reconciliation"
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/70 text-foreground transition-colors group"
                >
                  <FileSpreadsheet className="h-4 w-4 text-primary shrink-0" />
                  <div>
                    <p className="font-semibold text-xs group-hover:text-primary">
                      Offline 2B Matcher
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Stateless zero-DB matcher
                    </p>
                  </div>
                </Link>

                <Link
                  href="/free-tools/itc-calculator"
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/70 text-foreground transition-colors group"
                >
                  <Calculator className="h-4 w-4 text-emerald-500 shrink-0" />
                  <div>
                    <p className="font-semibold text-xs group-hover:text-primary">
                      ITC Mismatch Calc
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Rule 88D penalty diagnostic
                    </p>
                  </div>
                </Link>

                <Link
                  href="/gst-late-fee-calculator"
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/70 text-foreground transition-colors group"
                >
                  <Scale className="h-4 w-4 text-amber-500 shrink-0" />
                  <div>
                    <p className="font-semibold text-xs group-hover:text-primary">
                      Late Fee Calculator
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      CGST/SGST &amp; 18% interest
                    </p>
                  </div>
                </Link>

                <Link
                  href="/drc-01c-notice"
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/70 text-foreground transition-colors group"
                >
                  <Wrench className="h-4 w-4 text-purple-500 shrink-0" />
                  <div>
                    <p className="font-semibold text-xs group-hover:text-primary">
                      DRC-01C Reply Guide
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      7-day statutory workflow
                    </p>
                  </div>
                </Link>
              </div>

              <div className="pt-2 border-t border-border/40 space-y-2">
                <Link
                  href="/gst-reconciliation-software"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary text-xs font-semibold transition-colors"
                >
                  <span>GST Reconciliation Software</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
                <Link
                  href="/register"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition-colors shadow-xs"
                >
                  <span>Start 14-Day Free Trial</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Schema Block Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(finalArticleSchema) }}
      />

      {post.faqs && post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: post.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
      )}
    </div>
  );
}
