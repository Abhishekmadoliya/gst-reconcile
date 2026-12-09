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
    {
      name: "Tally Prime",
      icon: <LineChart className="h-5 w-5 text-indigo-500" />,
      href: "/integrations/tally",
    },
    {
      name: "Zoho Books",
      icon: <BookOpen className="h-5 w-5 text-blue-500" />,
      href: "/integrations/zoho-books",
    },
    {
      name: "Busy Accounting",
      icon: <Briefcase className="h-5 w-5 text-amber-600" />,
      href: "/integrations/busy-accounting",
    },
    {
      name: "Marg ERP",
      icon: <Layers className="h-5 w-5 text-emerald-500" />,
      href: "/integrations/marg-erp",
    },
    {
      name: "SAP",
      icon: <Building className="h-5 w-5 text-sky-600" />,
      href: "/integrations/sap",
    },
    {
      name: "GST Portal",
      icon: <Landmark className="h-5 w-5 text-emerald-600" />,
      href: "/gstr-2b-reconciliation",
    },
    {
      name: "Sandbox.co.in GSP",
      icon: <PlugZap className="h-5 w-5 text-violet-500" />,
      href: "/gst-reconciliation-software",
    },
  ];

  return (
    <section className="w-full py-10 bg-background border-b border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-6">
          Seamlessly integrates with your existing workflow
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-85">
          {logos.map((logo, idx) => (
            <Link
              key={idx}
              href={logo.href}
              className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all hover:text-primary"
            >
              <span className="flex items-center justify-center">
                {logo.icon}
              </span>
              <span className="font-bold text-sm text-foreground/80">
                {logo.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
