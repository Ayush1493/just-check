import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/content/industries";
import { industryIcons } from "../icons";
import { SectionHeading } from "../ui/section-heading";
import { LinkButton } from "../ui/button";
import { cn } from "@/lib/utils";

/** Big typographic index of industries; each row floods with colour on hover. */
export function IndustriesGrid({ heading = true, cta = true, tinted = true }: { heading?: boolean; cta?: boolean; tinted?: boolean }) {
  return (
    <section className={cn("section", tinted && "bg-white")}>
      <div className="container-x">
        {heading && (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              align="left"
              eyebrow="Industries we know"
              title={
                <>
                  Playbooks written for <span className="accent text-brand-600">your</span> kind of customer.
                </>
              }
            />
            <p data-reveal className="leading-relaxed text-muted lg:col-span-4 lg:pb-2">
              Every industry has its own buyers, sales cycle and objections. Pick yours to see how we approach it.
            </p>
          </div>
        )}

        <ul className={cn("border-b border-ink/10", heading && "mt-14 sm:mt-20")}>
          {industries.map((ind, i) => {
            const Icon = industryIcons[ind.icon];
            return (
              <li key={ind.slug} data-reveal style={{ transitionDelay: `${i * 50}ms` }}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 overflow-hidden border-t border-ink/10 py-6 sm:gap-8 sm:py-8"
                >
                  {/* Colour flood */}
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                  />
                  <span className="num relative pl-1 text-sm text-muted transition-colors duration-500 group-hover:text-white/40 sm:pl-4">
                    0{i + 1}
                  </span>
                  <span className="relative">
                    <span className="block font-display text-3xl font-semibold tracking-[-0.04em] transition-all duration-500 group-hover:translate-x-2 group-hover:text-white sm:text-5xl lg:text-6xl">
                      {ind.name}
                    </span>
                    <span className="mt-2 block max-w-xl text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/60 sm:text-base">
                      {ind.short}
                    </span>
                  </span>
                  <span className="relative flex items-center gap-3 pr-1 sm:pr-4">
                    <span className="hidden h-14 w-14 items-center justify-center rounded-full bg-lavender text-brand-700 transition-all duration-500 group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-zest group-hover:text-ink md:flex">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-white/30 group-hover:text-white sm:h-14 sm:w-14">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {cta && (
          <div data-reveal className="mt-12 flex justify-center">
            <LinkButton href="/industries" variant="dark" size="lg">
              All industry solutions <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
        )}
      </div>
    </section>
  );
}
