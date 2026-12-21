import Link from "next/link";
import { cn } from "@/lib/utils";

const colsClass = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;

/** Editorial grid of numbered points separated by hairlines. */
export function NumberedGrid({
  items,
  cols = 3,
  tone = "light",
  className,
}: {
  items: { title: string; text: string }[];
  cols?: 1 | 2 | 3 | 4;
  tone?: "light" | "dark" | "white";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "grid gap-px overflow-hidden rounded-[2rem]",
        colsClass[cols],
        dark ? "bg-white/10" : "bg-ink/10 ring-1 ring-ink/10",
        className,
      )}
    >
      {items.map((it, i) => (
        <div
          key={it.title}
          data-reveal
          style={{ transitionDelay: `${(i % 4) * 70}ms` }}
          className={cn(
            "group flex flex-col p-7 transition-colors duration-500 sm:p-8",
            dark ? "bg-ink text-white hover:bg-brand-700" : tone === "white" ? "bg-white hover:bg-lavender" : "bg-paper hover:bg-white",
          )}
        >
          <span
            className={cn(
              "num flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium transition-colors duration-500",
              dark ? "bg-white/10 text-white group-hover:bg-zest group-hover:text-ink" : "bg-ink text-white group-hover:bg-brand-600",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={cn("mt-8 text-xl font-semibold leading-tight sm:text-2xl", dark && "text-white")}>{it.title}</h3>
          <p className={cn("mt-3 text-sm leading-relaxed sm:text-[15px]", dark ? "text-white/60" : "text-muted")}>{it.text}</p>
        </div>
      ))}
    </div>
  );
}

/** Big typographic links, e.g. "Real Estate / Education / Solar". */
export function BigLinks({ label, links }: { label: string; links: { href: string; label: string }[] }) {
  return (
    <div data-reveal>
      <p className="eyebrow">{label}</p>
      <ul className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
        {links.map((l, i) => (
          <li key={l.href} className="flex items-baseline gap-4">
            <Link href={l.href} className="relative transition-colors hover:text-brand-600 after:absolute after:-bottom-1 after:left-0 after:h-[3px] after:w-full after:origin-left after:scale-x-0 after:bg-zest after:transition-transform after:duration-500 hover:after:scale-x-100">
              {l.label}
            </Link>
            {i < links.length - 1 && <span className="font-serif text-2xl font-normal italic text-ink/25 sm:text-4xl">/</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
