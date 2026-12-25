export type ServiceCategorySlug =
  | "gst"
  | "income-tax"
  | "business-registration"
  | "licences"
  | "accounting";

export type ServiceIconName =
  | "IndianRupee"
  | "Calculator"
  | "Building2"
  | "Award"
  | "BookOpen"
  | "FileCheck2"
  | "FileText"
  | "RotateCcw"
  | "ShieldAlert"
  | "Receipt"
  | "Percent"
  | "Briefcase"
  | "Users"
  | "Landmark"
  | "Factory"
  | "BadgeCheck"
  | "Utensils"
  | "CreditCard"
  | "Hash"
  | "Globe"
  | "KeyRound"
  | "Wallet"
  | "UserCheck"
  | "HeartPulse";

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceFeeInfo {
  professionalFee: string;
  governmentFeeNote: string;
  expectedTimeline: string;
  disclaimer: string;
}

export interface ServiceItem {
  slug: string;
  category: ServiceCategorySlug;
  title: string;
  shortTitle: string;
  priority: number; // 1 = highest priority (matches implementation priority list)
  icon: ServiceIconName;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** 01 - What is this service? */
  overview: {
    heading: string;
    paragraphs: string[];
    highlights?: string[];
  };
  /** 02 - Who needs this service? */
  whoNeedsIt: {
    heading: string;
    intro: string;
    items: string[];
  };
  /** 03 - Eligibility and requirements */
  eligibility: {
    heading: string;
    intro: string;
    items: string[];
  };
  /** 04 - Documents required */
  documents: {
    heading: string;
    intro: string;
    groups: {
      label: string;
      items: string[];
    }[];
  };
  /** 05 - Step-by-step process */
  process: {
    heading: string;
    intro: string;
    steps: ServiceProcessStep[];
  };
  /** 06 - Fees and expected timeline */
  feesAndTimeline: ServiceFeeInfo;
  /** 07 - Frequently asked questions */
  faqs: ServiceFAQ[];
  /** 08 - Related services (format: "category/slug") */
  related: string[];
}

export interface ServiceCategory {
  slug: ServiceCategorySlug;
  name: string;
  shortName: string;
  icon: ServiceIconName;
  tagline: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  overview: string[];
  highlights: string[];
  ctaText: string;
}
