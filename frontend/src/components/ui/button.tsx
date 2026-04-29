import * as React from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-rv-primary text-slate-950 hover:bg-sky-300 shadow-glow",
  secondary: "border border-rv-border bg-rv-elevated text-rv-text hover:border-rv-primary/70",
  ghost: "text-rv-muted hover:bg-white/5 hover:text-rv-text",
  danger: "bg-rv-ai text-white hover:bg-orange-500",
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "focus-ring inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
