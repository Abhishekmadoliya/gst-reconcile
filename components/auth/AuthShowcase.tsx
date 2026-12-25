import Link from "next/link";
import TaxSolverLogo from "../logos/v1";

export default function AuthShowcase() {
  const cycleMarks = [
    { day: "11th", label: "GSTR-1 filed" },
    { day: "14th", label: "GSTR-2B issued" },
    { day: "20th", label: "GSTR-3B closed" },
  ];

  return (
    <div className="hidden lg:flex lg:col-span-6 flex-col justify-between p-12 xl:p-16 bg-[#0d1c18] dark:bg-[#090d0c] text-[#f4f2ec] border-r border-white/10 h-full relative overflow-hidden">
      {/* Subtle archival ledger lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(244,242,236,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,242,236,0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Quiet vertical brass/emerald margin rule like a printed ledger */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 xl:left-12 inset-y-0 w-px bg-[#34a889]/25"
      />

      {/* Top Brand Wordmark */}
      <div className="relative z-10 flex items-center justify-between pl-4">
        <Link
          href="/"
          className="inline-flex items-center hover:opacity-85 transition-opacity duration-150 w-fit"
        >
          <TaxSolverLogo size={26} color="#f4f2ec" />
        </Link>
        <span className="text-xs font-mono text-[#f4f2ec]/55 ts-num">
          FY 2026-27
        </span>
      </div>

      {/* Center Editorial Quote */}
      <div className="relative z-10 pl-4 max-w-lg my-auto py-12">
        <div
          aria-hidden="true"
          className="h-px w-10 bg-[#34a889] mb-8"
        />

        <blockquote className="text-3xl xl:text-[2.35rem] font-normal tracking-[-0.025em] leading-[1.2] text-[#f4f2ec]">
          Every rupee of unclaimed credit is working capital waiting for a cleaner ledger.
        </blockquote>

        <p className="mt-6 text-sm text-[#f4f2ec]/65 leading-relaxed max-w-md">
          Reconcile purchase registers against GSTR-2B with calm precision — before the 20th deadline, without brittle spreadsheets.
        </p>

        {/* Quiet Filing Cycle Rule (pure editorial typography, not a card) */}
        <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
          {cycleMarks.map((mark, index) => (
            <div key={mark.day} className="space-y-1">
              <p className="text-sm font-mono font-medium text-[#46be95] ts-num">
                {mark.day}
              </p>
              <p className="text-xs text-[#f4f2ec]/60 leading-snug">
                {mark.label}
              </p>
              {index < cycleMarks.length - 1 && (
                <span className="sr-only">then</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Statutory Attribution */}
      <div className="relative z-10 pl-4 flex items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-mono text-[#f4f2ec]/50">
        <span>CGST Rule 88D &middot; Section 16(2)(aa)</span>
        <span>Licensed GSP pipeline</span>
      </div>
    </div>
  );
}
