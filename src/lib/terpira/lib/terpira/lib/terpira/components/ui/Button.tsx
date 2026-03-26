import React from "react";

export function Button({ children, variant = "primary", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" }) {
  const base = "inline-flex items-center gap-3 rounded-md px-4 py-2 text-sm font-semibold transition-transform duration-150";
  const primary = "btn-primary";
  const ghost = "btn-ghost border border-neutral-200 dark:border-white/10";

  const classes = [base, variant === "primary" ? primary : ghost, props.className].filter(Boolean).join(" ");

  return (
    <button {...props} className={classes}>
      {children}
    </button>
  );
}
