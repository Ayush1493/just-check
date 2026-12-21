import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content/services";
import { serviceIcons } from "@/components/icons";
import { PageHero } from "@/components/sections/page-hero";
import { InquirySection } from "@/components/sections/inquiry-section";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Digital Marketing Services",
  description:
    "Social media marketing, Meta advertising, ChatGPT business listing & ads, and website development: everything a growing business needs to generate qualified leads.",
  alternates: { canonical: "/services" },
};

const tones = ["bg-brand-600 text-white", "bg-ink text-white", "bg-lavender text-ink", "bg-zest text-ink"];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/services", label: "Services" }]}
        eyebrow="Our services"
        title={
          <>
            Marketing built around <span className="accent text-brand-600">leads</span> and growth
          </>
        }
        intro="Choose a single service or combine them into a complete digital marketing plan. Every service follows the same principle: clear goals, quality creative, transparent reporting."
      />
      <section className="pb-24 sm:pb-32">
        <div className="container-x space-y-4">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            const dark = i < 2;
            return (
              <article key={s.slug} data-reveal className="group grid gap-px overflow-hidden rounded-[2rem] bg-ink/10 ring-1 ring-ink/10 lg:grid-cols-12">
                <Link
                  href={`/services/${s.slug}`}
                  className={cn("relative flex flex-col p-8 transition-colors sm:p-10 lg:col-span-5", tones[i % tones.length])}
                >
                  <div className="flex items-center justify-between">
                    <span className={cn("flex h-14 w-14 items-center justify-center rounded-2xl", dark ? "bg-white/10" : "bg-white")}>
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className={cn("num text-sm", dark ? "text-white/50" : "text-ink/45")}>0{i + 1} / 0{services.length}</span>
                  </div>
                  <h2 className={cn("mt-14 font-display text-4xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-5xl", dark && "text-white")}>
                    {s.name}
                  </h2>
                  <p className={cn("mt-4 font-serif text-xl italic", dark ? "text-white/70" : "text-ink/70")}>{s.tagline}</p>
                  <span className="mt-10 inline-flex items-center gap-2 text-sm font-medium">
                    View details
                    <span className={cn("flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45", dark ? "bg-zest text-ink" : "bg-ink text-white")}>
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </Link>
                <div className="flex flex-col bg-white p-8 sm:p-10 lg:col-span-7">
                  <p className="leading-relaxed text-muted">{s.summary}</p>
                  <ul className="mt-8 grid flex-1 content-start gap-x-8 sm:grid-cols-2">
                    {s.deliverables.slice(0, 8).map((d) => (
                      <li key={d.title} className="flex gap-3 border-t border-ink/[0.07] py-3.5 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                        <span>
                          <span className="block font-medium">{d.title}</span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-muted">{d.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  {s.pricing && (
                    <Link
                      href={`/services/${s.slug}#packages`}
                      className="mt-6 inline-flex w-fit items-center gap-1.5 border-b border-ink pb-0.5 text-sm font-medium hover:border-brand-600 hover:text-brand-600"
                    >
                      Packages from {s.pricing.plans[0]?.price} {s.pricing.plans[0]?.period} <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <IndustriesGrid />
      <InquirySection defaultService="Complete Digital Marketing" />
    </>
  );
}
