import Link from "next/link";
import {
  LineChart,
  BookOpen,
  Briefcase,
  Building,
  Landmark,
  PlugZap,
  Layers,
} from "lucide-react";

export default function IntegrationsBar() {
  const logos = [
    { name: "Tally Prime", icon: LineChart, href: "/integrations/tally" },
    { name: "Zoho Books", icon: BookOpen, href: "/integrations/zoho-books" },
    {
      name: "Busy Accounting",
      icon: Briefcase,
      href: "/integrations/busy-accounting",
    },
    { name: "Marg ERP", icon: Layers, href: "/integrations/marg-erp" },
    { name: "SAP", icon: Building, href: "/integrations/sap" },
    { name: "GST Portal", icon: Landmark, href: "/gstr-2b-reconciliation" },
    {
      name: "Sandbox.co.in GSP",
      icon: PlugZap,
      href: "/gst-reconciliation-software",
    },
  ];

  return (
    <section className="w-full py-10 bg-surface-subtle border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs text-muted-foreground text-center mb-6">
          Works with your existing accounting ERP and licensed GSP stack
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 sm:gap-x-10">
          {logos.map((logo) => {
            const Icon = logo.icon;
            return (
              <Link
                key={logo.name}
                href={logo.href}
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-150"
              >
                <Icon className="h-4 w-4 stroke-[1.5] shrink-0" />
                <span className="text-[13px] font-medium">{logo.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
