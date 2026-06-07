import Link from "next/link";
import type {ComponentPropsWithoutRef, ReactNode} from "react";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
} & ComponentPropsWithoutRef<"button">;

const variants = {
  primary: "bg-text text-bg shadow-soft hover:-translate-y-0.5 hover:bg-graphite focus-visible:ring-4 focus-visible:ring-accent/20",
  secondary: "border border-line bg-surface/75 text-text shadow-soft backdrop-blur hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface focus-visible:ring-4 focus-visible:ring-accent/20",
  ghost: "text-text hover:bg-text/5 focus-visible:ring-4 focus-visible:ring-accent/15"
};

export function Button({href, variant = "primary", children, className = "", ...props}: ButtonProps) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 motion-reduce:transition-none ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
