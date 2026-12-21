import { ArrowRight, Check, Gift, Info } from "lucide-react";
import type { PricingBlock } from "@/lib/content/services";
import { SectionHeading } from "../ui/section-heading";
import { LinkButton } from "../ui/button";
import { cn } from "@/lib/utils";

export function Pricing({ block, serviceName }: { block: PricingBlock; serviceName: string }) {
  return (
    <section id="packages" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Packages" title={block.title} description={block.subtitle} />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {block.plans.map((p, i) => (
            <div
              key={p.name}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
              className={cn(
                "relative flex flex-col rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-1",
                p.highlight ? "bg-ink text-white shadow-lift" : "bg-white ring-1 ring-ink/[0.07]",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className={cn("text-2xl font-semibold", p.highlight && "text-white")}>{p.name}</h3>
                {p.badge && <span className="rounded-md bg-zest px-2.5 py-1 text-xs font-semibold text-ink">{p.badge}</span>}
              </div>
              <p className={cn("mt-2 min-h-[2.5rem] text-sm", p.highlight ? "text-white/60" : "text-muted")}>{p.description}</p>
              <p className="mt-8 flex items-baseline gap-1.5">
                <span className="num font-display text-5xl font-semibold tracking-[-0.04em]">{p.price}</span>
                <span className={cn("text-sm", p.highlight ? "text-white/50" : "text-muted")}>{p.period}</span>
              </p>
              <ul className={cn("mt-8 flex-1 space-y-3 border-t pt-8", p.highlight ? "border-white/10" : "border-ink/[0.07]")}>
                {p.features.map((f) => (
                  <li key={f} className={cn("flex gap-3 text-sm", p.highlight ? "text-white/85" : "text-ink/80")}>
                    <span className={cn("mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full", p.highlight ? "bg-zest text-ink" : "bg-ink text-white")}>
                      <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              {p.bonus && (
                <p className={cn("mt-8 flex gap-2 rounded-2xl p-4 text-xs font-medium", p.highlight ? "bg-white/[0.07] text-white/80" : "bg-lavender text-ink/80")}>
                  <Gift className="h-4 w-4 shrink-0" /> {p.bonus}
                </p>
              )}
              <LinkButton
                href={`/contact?service=${encodeURIComponent(serviceName)}&plan=${encodeURIComponent(p.name)}`}
                variant={p.highlight ? "zest" : "dark"}
                size="lg"
                className="mt-8 w-full"
              >
                Get started with {p.name} <ArrowRight className="h-4 w-4" />
              </LinkButton>
            </div>
          ))}
        </div>
        <div data-reveal className="mt-6 flex flex-col gap-3 rounded-[2rem] border border-dashed border-ink/20 p-6 sm:flex-row sm:gap-6">
          <p className="flex shrink-0 items-center gap-2 text-sm font-semibold">
            <Info className="h-4 w-4 text-brand-600" /> {block.notesTitle ?? "Ad spend is not included"}
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted sm:pl-4">
            {block.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
