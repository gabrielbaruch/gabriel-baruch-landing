import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "gold" | "forest" | "outline-light" | "outline-dark";

const variants: Record<ButtonVariant, string> = {
  gold: "bg-gold-400 text-forest-950 hover:bg-gold-300 shadow-[0_10px_30px_-10px_rgba(212,184,122,.6)]",
  forest: "bg-forest-900 text-ivory-50 hover:bg-forest-800 shadow-[0_10px_30px_-12px_rgba(8,32,26,.6)]",
  "outline-light": "border border-gold-400/70 text-ivory-50 bg-white/5 backdrop-blur hover:bg-gold-400 hover:text-forest-950",
  "outline-dark": "border border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-ivory-50",
};

export const buttonClass = (variant: ButtonVariant = "gold", extra = "") =>
  `group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-[13px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 active:scale-[.98] ${variants[variant]} ${extra}`;

export function Button({
  variant = "gold",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; children: ReactNode }) {
  return (
    <button type="button" className={buttonClass(variant, className)} {...props}>
      {children}
    </button>
  );
}
