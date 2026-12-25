import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import {
  ALL_SERVICES,
  getCategoryBySlug,
  getRelatedServices,
  getServiceBySlug,
} from "@/lib/services";

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({
    category: service.category,
    service: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, service: serviceSlug } = await params;
  const service = getServiceBySlug(categorySlug, serviceSlug);
  if (!service) return {};

  const url = `https://taxsolver.in/services/${service.category}/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      type: "website",
      url,
      images: ["/og-image.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}) {
  const { category: categorySlug, service: serviceSlug } = await params;
  const service = getServiceBySlug(categorySlug, serviceSlug);
  const category = getCategoryBySlug(categorySlug);

  if (!service || !category) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.related);
  const pageUrl = `https://taxsolver.in/services/${category.slug}/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    serviceType: service.shortTitle,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    provider: {
      "@type": "Organization",
      name: "TaxSolver",
      url: "https://taxsolver.in",
      telephone: "+91-9310069214",
      email: "support@taxsolver.in",
    },
    url: pageUrl,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://taxsolver.in" },
          { name: "Services", url: "https://taxsolver.in/services" },
          {
            name: category.name,
            url: `https://taxsolver.in/services/${category.slug}`,
          },
          { name: service.shortTitle, url: pageUrl },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ServicePageTemplate
        service={service}
        category={category}
        relatedServices={relatedServices}
      />
    </>
  );
}
