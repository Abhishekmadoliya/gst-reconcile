import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Firm Onboarding | TaxSolver",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
