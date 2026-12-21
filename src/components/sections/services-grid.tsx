import Link from "next/link";
import { ArrowRight, ArrowUpRight, Heart, MousePointer2, Play, Sparkles } from "lucide-react";
import { services, type Service } from "@/lib/content/services";
import { serviceIcons } from "../icons";
import { SectionHeading } from "../ui/section-heading";
import { LinkButton } from "../ui/button";
import { cn } from "@/lib/utils";

/** Compact card, used where services are listed alongside other content. */
export function ServiceCard({ service, i = 0 }: { service: Service; i?: number }) {
  const Icon = serviceIcons[service.icon];
  return (
    <Link
      href={`/services/${service.slug}`}
      data-reveal
      style={{ transitionDelay: `${i * 80}ms` }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white p-7 shadow-soft ring-1 ring-ink/[0.06] transition-all duration-500 hover:-translate-y-1 hover:bg-ink hover:shadow-lift"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender text-brand-700 transition-colors duration-500 group-hover:bg-zest group-hover:text-ink">
          <Icon className="h-6 w-6" />
        </span>
        <span className="num text-sm text-muted transition-colors group-hover:text-white/40">0{services.indexOf(service) + 1}</span>
      </div>
      <h3 className="mt-8 text-2xl font-semibold transition-colors group-hover:text-white">{service.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted transition-colors group-hover:text-white/60">{service.tagline}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition-colors group-hover:text-zest">
        Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

const themes = [
  { card: "bg-brand-600 text-white", sub: "text-white/70", chip: "bg-white/12 text-white ring-white/20", link: "bg-zest text-ink", num: "text-white/50" },
  { card: "bg-ink text-white", sub: "text-white/60", chip: "bg-white/[0.07] text-white ring-white/15", link: "bg-brand-500 text-white", num: "text-white/40" },
  { card: "bg-lavender text-ink", sub: "text-ink/65", chip: "bg-white text-ink ring-ink/10", link: "bg-ink text-white", num: "text-ink/40" },
  { card: "bg-zest text-ink", sub: "text-ink/70", chip: "bg-ink/[0.06] text-ink ring-ink/15", link: "bg-ink text-white", num: "text-ink/45" },
];

/** Full-width service cards that stack on top of each other as you scroll. */
export function ServicesGrid({ heading = true, cta = true }: { heading?: boolean; cta?: boolean }) {
  return (
    <section className="section">
      <div className="container-x">
        {heading && (
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="What we do"
              title={
                <>
                  Four services. <span className="accent text-brand-600">One</span> growth engine.
                </>
              }
            />
            <p data-reveal className="max-w-sm leading-relaxed text-muted lg:pb-2">
              Build trust organically, generate leads with paid ads, get found in AI search and convert visitors on a site built
              for enquiries.
            </p>
          </div>
        )}

        <ol className={cn("relative flex flex-col gap-6", heading && "mt-14 sm:mt-20")}>
          {services.map((s, i) => {
            const t = themes[i % themes.length];
            return (
              <li key={s.slug} className="sticky" style={{ top: `calc(6rem + ${i * 1.25}rem)` }}>
                <article
                  className={cn(
                    "grid min-h-[34rem] gap-10 overflow-hidden rounded-[2rem] p-7 shadow-[0_-20px_60px_-30px_rgb(21_12_42/0.45)] sm:p-10 lg:min-h-[30rem] lg:grid-cols-12 lg:p-14",
                    t.card,
                  )}
                >
                  <div className="flex flex-col lg:col-span-7">
                    <div className={cn("num flex items-center gap-3 text-sm", t.num)}>
                      <span>0{i + 1}</span>
                      <span className="h-px w-10 bg-current" />
                      <span>{s.shortName}</span>
                    </div>
                    <h3 className="mt-6 font-display text-4xl font-semibold leading-[0.95] tracking-[-0.045em] text-inherit sm:text-6xl">
                      {s.name}
                    </h3>
                    <p className={cn("mt-5 max-w-lg font-serif text-xl italic leading-snug sm:text-2xl", t.sub)}>{s.tagline}</p>
                    <ul className="mt-8 flex flex-wrap gap-2">
                      {s.deliverables.slice(0, 5).map((d) => (
                        <li key={d.title} className={cn("rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 sm:text-sm", t.chip)}>
                          {d.title}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-10">
                      <Link
                        href={`/services/${s.slug}`}
                        className={cn(
                          "group inline-flex items-center gap-3 rounded-full py-2 pl-5 pr-2 text-sm font-medium transition-transform duration-300 hover:scale-[1.03] active:scale-95",
                          t.link,
                        )}
                      >
                        Explore {s.shortName.toLowerCase()}
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 ring-1 ring-current/10 transition-transform duration-300 group-hover:rotate-45">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </Link>
                      {s.pricing && <span className={cn("text-sm", t.sub)}>Packages from {s.pricing.plans[0]?.price} {s.pricing.plans[0]?.period}</span>}
                    </div>
                  </div>
                  <div className="relative hidden items-center justify-center sm:flex lg:col-span-5">
                    <Vignette kind={s.icon} />
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        {cta && (
          <div data-reveal className="mt-14 flex justify-center">
            <LinkButton href="/services" variant="secondary" size="lg">
              Compare all services <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
        )}
      </div>
    </section>
  );
}

/** Small illustrative UI per service (decorative). */
function Vignette({ kind }: { kind: Service["icon"] }) {
  if (kind === "social") {
    const tiles = [
      "from-brand-300 to-brand-500",
      "from-zest to-lime-300",
      "from-brand-800 to-brand-950",
      "from-white to-brand-200",
      "from-brand-400 to-fuchsia-400",
      "from-brand-950 to-brand-700",
      "from-amber-200 to-zest",
      "from-brand-200 to-white",
      "from-brand-500 to-brand-800",
    ];
    return (
      <div aria-hidden className="relative w-full max-w-xs rotate-3 rounded-[1.75rem] bg-white p-3 shadow-lift">
        <div className="flex items-center gap-2 px-1 pb-3">
          <span className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-500 to-zest" />
          <span className="h-2 w-20 rounded-full bg-ink/10" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {tiles.map((g, i) => (
            <span key={i} className={cn("relative aspect-square rounded-lg bg-gradient-to-br", g)}>
              {i % 4 === 1 && <Play className="absolute right-1.5 top-1.5 h-3 w-3 fill-white text-white" />}
            </span>
          ))}
        </div>
        <span className="absolute -left-6 bottom-10 flex animate-float items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs font-medium text-white shadow-lift">
          <Heart className="h-3.5 w-3.5 fill-zest text-zest" /> Saved & shared
        </span>
      </div>
    );
  }
  if (kind === "meta") {
    return (
      <div aria-hidden className="relative w-full max-w-xs -rotate-2">
        <div className="rounded-[1.5rem] bg-white p-4 text-ink shadow-lift">
          <div className="flex items-center gap-2">
            <span className="h-7 w-7 rounded-full bg-brand-600" />
            <div>
              <span className="block h-2 w-16 rounded-full bg-ink/15" />
              <span className="mt-1 block text-[10px] text-muted">Sponsored</span>
            </div>
          </div>
          <div className="mt-3 aspect-[4/3] rounded-xl bg-[radial-gradient(circle_at_30%_30%,#d6ff4f,transparent_45%),linear-gradient(135deg,#8657f5,#2b0f5d)]" />
          <div className="mt-3 flex items-center justify-between">
            <span className="h-2 w-24 rounded-full bg-ink/10" />
            <span className="rounded-md bg-brand-600 px-3 py-1.5 text-[11px] font-semibold text-white">Get quote</span>
          </div>
        </div>
        <div className="absolute -bottom-8 -right-4 flex h-20 w-36 items-end gap-1 rounded-2xl bg-zest p-3 shadow-lift">
          {[35, 50, 42, 70, 64, 92].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-ink" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  }
  if (kind === "chatgpt") {
    return (
      <div aria-hidden className="w-full max-w-sm space-y-3 text-sm">
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-3 text-white">
          Best solar installer near me for a 5 kW home system?
        </div>
        <div className="w-fit max-w-[92%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-ink shadow-soft">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-brand-600">
            <Sparkles className="h-3.5 w-3.5" /> AI answer
          </span>
          <span className="mt-2 block">Here are a few well-reviewed options nearby:</span>
          <span className="mt-2 block rounded-lg bg-zest/70 px-2 py-1 font-semibold">1. Your business ✓</span>
          <span className="mt-1 block px-2 text-muted">2. …</span>
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className="relative w-full max-w-sm rotate-2 overflow-hidden rounded-2xl bg-white shadow-lift">
      <div className="flex items-center gap-1.5 border-b border-ink/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-ink/[0.05]" />
      </div>
      <div className="grid grid-cols-5 gap-4 p-5">
        <div className="col-span-3 space-y-2">
          <span className="block h-4 w-full rounded bg-ink" />
          <span className="block h-4 w-3/4 rounded bg-ink" />
          <span className="mt-3 block h-2 w-full rounded bg-ink/10" />
          <span className="block h-2 w-5/6 rounded bg-ink/10" />
          <span className="mt-4 inline-block rounded-full bg-brand-600 px-3 py-1.5 text-[10px] font-semibold text-white">Book a call</span>
        </div>
        <div className="col-span-2 space-y-2 rounded-xl bg-lavender p-3">
          <span className="block h-5 rounded-md bg-white" />
          <span className="block h-5 rounded-md bg-white" />
          <span className="block h-5 rounded-md bg-white" />
          <span className="block h-6 rounded-md bg-ink" />
        </div>
      </div>
      <MousePointer2 className="absolute bottom-6 right-10 h-6 w-6 animate-float fill-ink text-white" />
    </div>
  );
}
