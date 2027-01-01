import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getPublishedBlogs, BlogPost } from "@/lib/blog";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";
import { buildOgImage, DEFAULT_OG_IMAGE_URL } from "@/lib/seo";
import { Calendar, User, Clock, ChevronRight, FileText } from "lucide-react";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "GST Reconciliation & Tax Compliance Blog | TaxSolver",
  description:
    "Read expert guides, tax compliance insights, and industry updates on GSTR-2B reconciliation, input tax credit optimization, and CGST rules. Stay compliant with TaxSolver.",
  alternates: {
    canonical: "https://www.taxsolver.in/blog",
  },
  openGraph: {
    title: "GST Reconciliation & Tax Compliance Blog | TaxSolver",
    description:
      "Read expert guides, tax compliance insights, and industry updates on GSTR-2B reconciliation, input tax credit optimization, and CGST rules.",
    type: "website",
    url: "https://www.taxsolver.in/blog",
    siteName: "TaxSolver",
    locale: "en_IN",
    images: [buildOgImage("GST Reconciliation & Tax Compliance Blog | TaxSolver")],
  },
  twitter: {
    card: "summary_large_image",
    title: "GST Reconciliation & Tax Compliance Blog | TaxSolver",
    description:
      "Expert guides on GSTR-2B reconciliation, ITC protection, DRC-01C notices, and CGST compliance rules.",
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default async function BlogListingPage() {
  const posts = await getPublishedBlogs();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "TaxSolver Compliance Blog",
    "url": "https://www.taxsolver.in/blog",
    "description":
      "Expert guides, tax compliance insights, and industry updates on GSTR-2B reconciliation and GST rules.",
    "publisher": {
      "@type": "Organization",
      "name": "TaxSolver",
      "url": "https://www.taxsolver.in",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.taxsolver.in/logo.png",
      },
    },
    "blogPost": posts.map((post) => {
      const entry: Record<string, unknown> = {
        "@type": "BlogPosting",
        "headline": post.title,
        "genre": post.category || "Taxation",
        "publisher": {
          "@type": "Organization",
          "name": "TaxSolver",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.taxsolver.in/logo.png",
          },
        },
        "url": `https://www.taxsolver.in/blog/${post.slug}`,
        "datePublished": post.publishDate,
        "author": {
          "@type": "Person",
          "name": post.author,
        },
        "description": post.excerpt,
      };
      if (post.seoTitle) entry.alternativeHeadline = post.seoTitle;
      if (post.featuredImage) entry.image = post.featuredImage;
      if (post.tags) entry.keywords = post.tags;
      if (post.wordCount) entry.wordCount = post.wordCount;
      return entry;
    }),
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Blog", url: "https://www.taxsolver.in/blog" },
        ]}
      />

      {/* Blog Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-card/30 to-background border-b border-border/50 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Blog</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-4">
            <FileText className="h-3.5 w-3.5" />
            Knowledge Hub &amp; Resources
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold font-sans tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground">
            TaxSolver Compliance Blog
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stay updated with expert tax analysis, CGST rule changes, GSTR-2B reconciliation best practices,
            and walkthroughs on preventing Input Tax Credit (ITC) tax leakage.
          </p>
        </div>
      </section>

      {/* Main Listing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full">
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: BlogPost) => (
              <article
                key={post.id}
                className="group flex flex-col bg-card border border-border/80 hover:border-primary/20 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-colors duration-200"
              >
                {/* Card Image / Placeholder */}
                <Link href={`/blog/${post.slug}`} className="block relative overflow-hidden aspect-video">
                  {post.featuredImage ? (
                    <Image
                      src={post.featuredImage}
                      alt={post.featuredImageAlt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group- transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-zinc-900 to-indigo-950/60 flex items-center justify-center relative border-b border-border/30">
                      <span className="text-[10px] tracking-wider uppercase font-bold text-muted-foreground/60">
                        {post.category || "TaxSolver"}
                      </span>
                    </div>
                  )}
                  {post.category && (
                    <span className="absolute top-3 left-3 bg-background/90 backdrop-blur-xs border border-border/50 text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded text-foreground">
                      {post.category}
                    </span>
                  )}
                </Link>

                {/* Card Content */}
                <div className="flex-1 p-6 flex flex-col text-left">
                  {/* Meta stats */}
                  <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.publishDate}
                    </span>
                    {post.readingTime && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readingTime} min read
                      </span>
                    )}
                  </div>

                  {/* Title & Excerpt */}
                  <h2 className="text-lg font-bold line-clamp-2 group-hover:text-primary transition-colors mb-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  {/* Footer Author & CTA */}
                  <div className="mt-auto pt-4 border-t border-border/40 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center border border-border">
                        <User className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <span className="text-[10px] font-bold text-foreground">
                        {post.author}
                      </span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary hover:gap-1.5 transition-colors"
                    >
                      Read Post
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-border bg-card/40 rounded-2xl p-16 text-center shadow-xs max-w-xl mx-auto">
            <FileText className="h-12 w-12 text-muted-foreground/60 mx-auto mb-4" />
            <h2 className="text-lg font-bold mb-1">No Articles Published</h2>
            <p className="text-xs text-muted-foreground mb-6">
              Our tax consultants and CA writers are currently drafting compliance articles. Check back shortly!
            </p>
            <Link
              href="/"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        )}
      </section>

      {/* CTA Conversion Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full text-left">
        <div className="border border-border bg-card/50 rounded-2xl p-8 md:p-10 space-y-8">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                About the TaxSolver GST Knowledge Hub
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                Our compliance library is written for Chartered Accountants, GST practitioners, and finance controllers managing monthly GSTR-1, GSTR-2B, and GSTR-3B return cycles in India. Each walkthrough breaks down practical invoice-matching workflows alongside relevant provisions of the CGST Act, 2017 and CGST Rules.
              </p>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                Topics cover Rule 88D Form DRC-01C mismatch notices, Section 16(2)(aa) supplier compliance verification, Section 50(3) interest calculations, Excel and Tally Purchase Register normalization, and QRMP payment deadlines. Content is reviewed by our compliance editorial desk—see our{" "}
                <Link href="/about-us" className="text-primary hover:underline font-semibold">
                  editorial background &amp; methodology
                </Link>.
              </p>
            </div>
            <div className="space-y-3">
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                Essential Statutory Pillar Guides &amp; Utilities
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <Link href="/gstr-2b-reconciliation" className="p-3.5 rounded-xl border border-border bg-background hover:border-primary/40 transition-colors">
                  <p className="font-bold text-foreground">GSTR-2B Complete Guide</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Static 14th cutoff rules, Section 16(2)(aa) &amp; mismatch buckets.</p>
                </Link>
                <Link href="/drc-01c-notice" className="p-3.5 rounded-xl border border-border bg-background hover:border-primary/40 transition-colors">
                  <p className="font-bold text-foreground">DRC-01C Notice Guide</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Rule 88D 7-day Part B response workflow &amp; DRC-03 reversal.</p>
                </Link>
                <Link href="/gst-due-date-calendar" className="p-3.5 rounded-xl border border-border bg-background hover:border-primary/40 transition-colors">
                  <p className="font-bold text-foreground">FY 2026–27 Due Date Calendar</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Monthly, QRMP Group A/B, CMP-08 &amp; GSTR-9 deadlines.</p>
                </Link>
                <Link href="/gst-late-fee-calculator" className="p-3.5 rounded-xl border border-border bg-background hover:border-primary/40 transition-colors">
                  <p className="font-bold text-foreground">Late Fee &amp; Interest Calculator</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Section 47 capped daily penalties &amp; 18% net cash interest.</p>
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <RelatedServicesSection
              compact
              title="Explore TaxSolver Compliance & Registration Services"
              subtitle="Work with tax specialists on GST registration, monthly returns, notice replies, ITR filing, and business registrations."
              serviceKeys={[
                "gst/registration",
                "gst/return-filing",
                "gst/notice-reply",
                "income-tax/itr-filing",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="bg-card border-t border-border/60 py-16 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_300px_at_right_top,rgba(59,130,246,0.05),transparent)]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl md:text-2xl font-bold mb-2">
              Ready to streamline your GSTR-2B reconciliation?
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              TaxSolver identifies vendor filing mismatches, normalizes invoice formatting variations, and helps prepare verified Input Tax Credit (ITC) schedules for GSTR-3B.
            </p>
          </div>
          <div className="shrink-0 flex gap-3">
            <Link
              href="/register"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/95 transition-colors flex-1 md:flex-initial"
            >
              Get Free Trial
            </Link>
            <Link
              href="/free-tools/offline-reconciliation"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background hover:bg-muted px-5 text-xs font-semibold transition-colors flex-1 md:flex-initial"
            >
              Try Free Matcher
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
    </div>
  );
}
