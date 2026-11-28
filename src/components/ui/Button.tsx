import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  gold: "bg-gold text-ink hover:bg-gold-bright",
  outline:
    "border border-gold/70 text-cream hover:border-gold-bright hover:text-gold-bright bg-transparent",
  ghost: "text-cream hover:text-gold",
};

type ButtonProps = {
  href?: string;
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
};

export function Button({
  href,
  variant = "gold",
  className,
  children,
  type = "button",
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center px-7 text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors duration-300",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
