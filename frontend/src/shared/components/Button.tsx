import type { ButtonHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router-dom";

type Variant = "primary" | "secondary" | "neutral";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "border border-brand bg-white text-brand hover:bg-brand-soft",
  neutral: "border border-line-strong bg-white text-ink hover:bg-canvas",
};

const sizes: Record<Size, string> = {
  sm: "h-9 rounded-lg px-3.5 text-sm",
  md: "h-11 rounded-[10px] px-4 text-[15px]",
  lg: "h-12 rounded-[10px] px-5 text-base",
};

function classes(variant: Variant, size: Size, extra: string): string {
  return `inline-flex items-center justify-center gap-2 font-semibold no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${extra}`;
}

type Look = { variant?: Variant; size?: Size };

export default function Button({
  variant = "primary",
  size = "lg",
  type = "button",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & Look) {
  return <button type={type} className={classes(variant, size, className)} {...props} />;
}

/** A link that looks like a button, for going to another page. */
export function ButtonLink({ variant = "primary", size = "lg", className = "", ...props }: LinkProps & Look) {
  return <Link className={classes(variant, size, className)} {...props} />;
}
