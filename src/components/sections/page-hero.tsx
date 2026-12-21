import Link from "next/link";
import type { ReactNode } from "react";
import { absoluteUrl, jsonLd } from "@/lib/utils";
import { Star } from "../ui/marquee";

type Crumb = { href: string; label: string };

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const trail = [{ href: "/", label: "Home" }, ...crumbs];
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
  };

  return (
    <section className="relative overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd)} />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[15%] -top-[40%] h-[60rem] w-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(134_87_245/0.2),transparent)]" />
        <Star className="absolute -right-24 top-10 h-[28rem] w-[28rem] animate-spin-slow text-brand-600/[0.06] sm:-right-10" />
      </div>
      <div className="container-x relative pb-16 pt-10 sm:pb-24 sm:pt-16">
        <nav aria-label="Breadcrumb" className="animate-fade-up">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-ink/25">/</span>}
                {i < trail.length - 1 ? (
                  <Link href={c.href} className="transition hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-ink">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-12 max-w-5xl sm:mt-16">
          {eyebrow && <span className="eyebrow animate-fade-up [animation-delay:60ms]">{eyebrow}</span>}
          <h1 className="display-lg mt-6 animate-fade-up [animation-delay:120ms]">{title}</h1>
          {intro && (
            <p className="mt-8 max-w-2xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:200ms] sm:text-xl">{intro}</p>
          )}
        </div>
        {children && <div className="mt-10 animate-fade-up [animation-delay:280ms]">{children}</div>}
      </div>
    </section>
  );
}
