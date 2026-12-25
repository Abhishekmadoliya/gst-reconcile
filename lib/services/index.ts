import { SERVICE_CATEGORIES } from "./categories";
import { GST_SERVICES } from "./data/gst";
import { INCOME_TAX_SERVICES } from "./data/income-tax";
import { BUSINESS_REGISTRATION_SERVICES } from "./data/business-registration";
import { LICENCES_SERVICES } from "./data/licences";
import { ACCOUNTING_SERVICES } from "./data/accounting";
import type {
  ServiceCategory,
  ServiceCategorySlug,
  ServiceItem,
} from "./types";

export * from "./types";
export { SERVICE_CATEGORIES };

export const TAXSOLVER_PHONE_DISPLAY = "+91 93100 69214";
export const TAXSOLVER_PHONE_RAW = "919310069214";
export const TAXSOLVER_EMAIL = "contact@taxsolver.in";

export function getWhatsAppLink(serviceName?: string): string {
  const message = serviceName
    ? `Hi TaxSolver, I would like a consultation regarding ${serviceName}.`
    : "Hi TaxSolver, I would like to discuss my tax or business compliance requirements.";
  return `https://wa.me/${TAXSOLVER_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

export const ALL_SERVICES: ServiceItem[] = [
  ...GST_SERVICES,
  ...INCOME_TAX_SERVICES,
  ...BUSINESS_REGISTRATION_SERVICES,
  ...LICENCES_SERVICES,
  ...ACCOUNTING_SERVICES,
];

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getServicesByCategory(
  categorySlug: ServiceCategorySlug,
): ServiceItem[] {
  return ALL_SERVICES.filter((service) => service.category === categorySlug);
}

export function getServiceBySlug(
  categorySlug: string,
  serviceSlug: string,
): ServiceItem | undefined {
  return ALL_SERVICES.find(
    (service) =>
      service.category === categorySlug && service.slug === serviceSlug,
  );
}

export function getRelatedServices(keys: string[]): ServiceItem[] {
  return keys
    .map((key) => {
      const [category, slug] = key.split("/");
      return getServiceBySlug(category, slug);
    })
    .filter((item): item is ServiceItem => Boolean(item));
}

export function getPriorityServices(limit = 8): ServiceItem[] {
  return [...ALL_SERVICES]
    .sort((a, b) => a.priority - b.priority)
    .slice(0, limit);
}

/**
 * Mega menu structure matching the desktop 3x2 dropdown layout.
 */
export interface MegaMenuGroup {
  category: ServiceCategory;
  links: { label: string; href: string }[];
}

export const MEGA_MENU_GROUPS: MegaMenuGroup[] = [
  {
    category: SERVICE_CATEGORIES[0], // GST Services
    links: [
      { label: "GST Registration", href: "/services/gst/registration" },
      { label: "GST Return Filing", href: "/services/gst/return-filing" },
      { label: "GST Refund", href: "/services/gst/refund" },
      { label: "GST Notice Reply", href: "/services/gst/notice-reply" },
    ],
  },
  {
    category: SERVICE_CATEGORIES[1], // Income Tax
    links: [
      { label: "ITR Filing", href: "/services/income-tax/itr-filing" },
      { label: "Income Tax Refund", href: "/services/income-tax/refund" },
      { label: "TDS Return Filing", href: "/services/income-tax/tds-return" },
      { label: "TCS Return Filing", href: "/services/income-tax/tcs-return" },
      {
        label: "Income Tax Notice Reply",
        href: "/services/income-tax/notice-reply",
      },
    ],
  },
  {
    category: SERVICE_CATEGORIES[2], // Business Registration
    links: [
      {
        label: "Proprietorship",
        href: "/services/business-registration/proprietorship",
      },
      {
        label: "Partnership Firm",
        href: "/services/business-registration/partnership",
      },
      {
        label: "LLP Registration",
        href: "/services/business-registration/llp",
      },
      {
        label: "Private Limited Company",
        href: "/services/business-registration/private-limited",
      },
      {
        label: "Society Registration",
        href: "/services/business-registration/society",
      },
      {
        label: "MSME / Udyam Registration",
        href: "/services/business-registration/udyam",
      },
    ],
  },
  {
    category: SERVICE_CATEGORIES[3], // Licences & Registrations
    links: [
      { label: "Trademark Registration", href: "/services/licences/trademark" },
      { label: "FSSAI Licence", href: "/services/licences/fssai" },
      { label: "PAN Card", href: "/services/licences/pan" },
      { label: "TAN Registration", href: "/services/licences/tan" },
      { label: "IEC Registration", href: "/services/licences/iec" },
      { label: "Digital Signature", href: "/services/licences/dsc" },
    ],
  },
  {
    category: SERVICE_CATEGORIES[4], // Accounting & Compliance
    links: [
      { label: "Bookkeeping", href: "/services/accounting/bookkeeping" },
      {
        label: "PF Registration",
        href: "/services/accounting/pf-registration",
      },
      { label: "PF Return Filing", href: "/services/accounting/pf-returns" },
      {
        label: "ESI Registration",
        href: "/services/accounting/esi-registration",
      },
      { label: "ESI Return Filing", href: "/services/accounting/esi-returns" },
    ],
  },
];
