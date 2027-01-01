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
import { buildOgImage, DEFAULT_OG_IMAGE_URL } from "@/lib/seo";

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

  const url = `https://www.taxsolver.in/services/${service.category}/${service.slug}`;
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
      siteName: "TaxSolver",
      locale: "en_IN",
      images: [buildOgImage(service.title)],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [DEFAULT_OG_IMAGE_URL],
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
  const pageUrl = `https://www.taxsolver.in/services/${category.slug}/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    serviceType: service.shortTitle,
    category: category.name,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: pageUrl,
      servicePhone: "+91-9310069214",
      availableLanguage: ["English", "Hindi"],
    },
    provider: {
      "@type": "Organization",
      name: "TaxSolver",
      url: "https://www.taxsolver.in",
      logo: "https://www.taxsolver.in/logo.png",
      telephone: "+91-9310069214",
      email: "contact@taxsolver.in",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Badarpur",
        addressLocality: "New Delhi",
        postalCode: "110044",
        addressCountry: "IN",
      },
      sameAs: [
        "https://twitter.com/taxsolver_in",
        "https://www.linkedin.com/company/taxsolver",
      ],
    },
    termsOfService: "https://www.taxsolver.in/terms-of-service",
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
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Services", url: "https://www.taxsolver.in/services" },
          {
            name: category.name,
            url: `https://www.taxsolver.in/services/${category.slug}`,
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
