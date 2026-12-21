import type { Metadata } from "next";
import { FolderOpen } from "lucide-react";
import { getCaseStudies } from "@/lib/data";
import { PageHero } from "@/components/sections/page-hero";
import { CaseStudyCard } from "@/components/sections/case-study-card";
import { Testimonials } from "@/components/sections/testimonials";
import { StatsBand } from "@/components/sections/stats-band";
import { CtaBand } from "@/components/sections/cta-band";
import { LinkButton } from "@/components/ui/button";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Work & Case Studies",
  description: "Selected client projects and case studies from Advolv Media: objectives, strategy, services delivered and verified results.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const [items, settings] = await Promise.all([getCaseStudies(), getSettings()]);
  return (
    <>
      <PageHero
        crumbs={[{ href: "/work", label: "Our Work" }]}
        eyebrow="Portfolio"
        title="Our work & results"
        intro="Selected projects and case studies. Each one shows the objective, the services we delivered, our strategy and the verified results, with the measurement period explained."
      />
      <section className="section pt-4">
        <div className="container-x">
          {items.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((cs, i) => (
                <CaseStudyCard key={cs.id} cs={cs} i={i} />
              ))}
            </div>
          ) : (
            <div className="card mx-auto max-w-2xl p-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <FolderOpen className="h-7 w-7" />
              </span>
              <h2 className="mt-5 text-2xl font-bold">Case studies coming soon</h2>
              <p className="mt-3 text-muted">
                We&apos;re preparing detailed case studies with client permission. In the meantime, ask us for examples relevant to your
                industry during a free consultation.
              </p>
              <LinkButton href="/contact" className="mt-6">
                Request relevant examples
              </LinkButton>
            </div>
          )}
        </div>
      </section>
      <StatsBand stats={settings.stats} />
      <Testimonials />
      <CtaBand />
    </>
  );
}
