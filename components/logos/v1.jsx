import React from "react";

/**
 * TaxSolver wordmark logo.
 * Lowercase geometric sans-serif wordmark aligned to the CSS variable theme.
 *
 * @param {{ size?: number, color?: string, className?: string }} props
 */
export default function TaxSolverLogo({ size = 24, color = "", className = "" }) {
  return (
    <span
      className={`text-foreground transition-colors duration-150 ${className}`}
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: "-0.03em",
        color: color || "currentColor",
        display: "inline-flex",
        alignItems: "center",
        userSelect: "none",
      }}
    >
      taxsolver
      <span
        aria-hidden="true"
        className="inline-block rounded-full bg-brand ml-0.5 self-end mb-[0.14em]"
        style={{ width: Math.max(4, Math.round(size * 0.2)), height: Math.max(4, Math.round(size * 0.2)) }}
      />
    </span>
  );
}
