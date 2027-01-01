import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import CategoryPageTemplate from "@/components/services/CategoryPageTemplate";
import {
  SERVICE_CATEGORIES,
  getCategoryBySlug,
  getServicesByCategory,
} from "@/lib/services";
import { buildOgImage, DEFAULT_OG_IMAGE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) return {};

  const url = `https://www.taxsolver.in/services/${category.slug}`;
  return {
    title: category.metaTitle,
    description: category.metaDescription,
    keywords: category.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: category.metaTitle,
      description: category.metaDescription,
      type: "website",
      url,
      siteName: "TaxSolver",
      locale: "en_IN",
      images: [buildOgImage(category.metaTitle)],
    },
    twitter: {
      card: "summary_large_image",
      title: category.metaTitle,
      description: category.metaDescription,
      images: [DEFAULT_OG_IMAGE_URL],
    },
  };
}

export default async function ServiceCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) {
    notFound();
  }

  const services = getServicesByCategory(category.slug);
  const otherCategories = SERVICE_CATEGORIES.filter(
    (c) => c.slug !== category.slug
  );

  const serviceListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: category.name,
    description: category.metaDescription,
    url: `https://www.taxsolver.in/services/${category.slug}`,
    numberOfItems: services.length,
    itemListElement: services.map((svc, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: svc.title,
      url: `https://www.taxsolver.in/services/${category.slug}/${svc.slug}`,
    })),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Services", url: "https://www.taxsolver.in/services" },
          {
            name: category.name,
            url: `https://www.taxsolver.in/services/${category.slug}`,
          },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceListSchema) }}
      />
      <CategoryPageTemplate
        category={category}
        services={services}
        otherCategories={otherCategories}
      />
    </>
  );
}
