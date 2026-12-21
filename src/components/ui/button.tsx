import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "white" | "whatsapp" | "dark" | "zest";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg:last-child]:translate-x-0.5";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_12px_30px_-12px_rgb(118_55_235/0.8)] hover:bg-brand-700 hover:shadow-[0_18px_40px_-14px_rgb(118_55_235/0.9)] focus-visible:outline-brand-600",
  dark: "bg-ink text-white hover:bg-brand-700 focus-visible:outline-ink",
  zest: "bg-zest text-ink hover:bg-white focus-visible:outline-zest",
  secondary: "border border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white",
  ghost: "text-ink hover:bg-ink/[0.05]",
  white: "bg-white text-ink hover:bg-zest shadow-lg",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1fb857]",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-4 text-[15px]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type LinkButtonProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function LinkButton({ href, variant, size, className, children, external, ...rest }: LinkButtonProps) {
  const cls = buttonClass(variant, size, className);
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant,
  size,
  className,
  ...rest
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClass(variant, size, className)} {...rest} />;
}
