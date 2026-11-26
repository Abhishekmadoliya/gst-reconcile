import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | TaxSolver",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
