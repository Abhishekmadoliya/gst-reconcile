import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthInitializer from "@/components/auth/AuthInitializer";
import QueryProvider from "@/components/providers/QueryProvider";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import CookieConsent from "@/components/landing/CookieConsent";
import AdSenseScript from "@/components/seo/AdSenseScript";
import { GoogleAnalytics } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.taxsolver.in"),
  title: "GSTR-2B Reconciliation Software for CA Firms | TaxSolver",
  description:
    "Automated GSTR-2B reconciliation software for Indian CA firms and finance teams. Match purchase registers against GSTR-2B, detect ITC mismatches, and prepare GSTR-3B schedules.",
  openGraph: {
    title: "GSTR-2B Reconciliation Software for CA Firms | TaxSolver",
    description:
      "Automated GSTR-2B reconciliation software for Indian CA firms and finance teams. Match purchase registers against GSTR-2B, detect ITC mismatches, and prepare GSTR-3B schedules.",
    type: "website",
    url: "https://www.taxsolver.in",
    siteName: "TaxSolver",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TaxSolver GST Reconciliation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GSTR-2B Reconciliation Software for CA Firms | TaxSolver",
    description:
      "Automated GSTR-2B reconciliation software for Indian CA firms. Match purchase registers against GSTR-2B, detect ITC mismatches, and prepare GSTR-3B schedules.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AdSenseScript />
        <QueryProvider>
          <AuthInitializer>
            <Header />
            {children}
            <Footer />
            <CookieConsent />
          </AuthInitializer>
        </QueryProvider>
        <GoogleAnalytics gaId="G-ZFP6DZ95DZ" />
      </body>
    </html>
  );
}
