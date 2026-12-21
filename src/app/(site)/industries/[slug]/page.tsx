import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { getIndustry, industries } from "@/lib/content/industries";
import { getService } from "@/lib/content/services";
import { industryIcons } from "@/components/icons";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceCard } from "@/components/sections/services-grid";
import { WorkResults } from "@/components/sections/work-results";
import { Faq } from "@/components/sections/faq";
import { InquirySection } from "@/components/sections/inquiry-section";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/button";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import { BigLinks, NumberedGrid } from "@/components/ui/numbered-grid";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return {
    title: ind.seoTitle,
    description: ind.seoDescription,
    alternates: { canonical: `/industries/${ind.slug}` },
    openGraph: { title: ind.seoTitle, description: ind.seoDescription, url: `/industries/${ind.slug}` },
  };
}

export default function IndustryPage(props: PageProps<"/industries/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <IndustryContent params={props.params} />
    </Suspense>
  );
}

async function IndustryContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const Icon = industryIcons[ind.icon];
  const relevant = ind.services.map(getService).filter((s) => s != null);
  const industryLabel = ind.slug === "other-industries" ? "Other" : ind.name;

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/industries", label: "Industries" },
          { href: `/industries/${ind.slug}`, label: ind.name },
        ]}
        eyebrow={`${ind.name} Marketing`}
        title={ind.hero.title}
        intro={ind.hero.intro}
      >
        <LinkButton href="#consultation" size="lg">
          Get a free {ind.name === "Other Industries" ? "" : `${ind.name.toLowerCase()} `}strategy call <ArrowRight className="h-4 w-4" />
        </LinkButton>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <SectionHeading align="left" eyebrow="Industry challenges" title={`What makes ${ind.name.toLowerCase()} marketing different`} />
          <NumberedGrid className="mt-14" items={ind.challenges} cols={3} tone="dark" />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zest text-ink">
                <Icon className="h-7 w-7" />
              </span>
              <SectionHeading className="mt-6" align="left" eyebrow="Our approach" title="Suggested campaign approach" description={ind.summary} />
            </div>
          </div>
          <NumberedGrid className="lg:col-span-8" items={ind.approach} cols={2} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading align="left" eyebrow="Relevant services" title={`Services for ${ind.name.toLowerCase()} businesses`} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relevant.map((s, i) => (
              <ServiceCard key={s.slug} service={s} i={i} />
            ))}
          </div>
        </div>
      </section>

      <WorkResults industry={industryLabel} title={`${ind.name} case studies`} />

      <Faq page={`industry:${ind.slug}`} fallback={ind.faqs} tinted title={`${ind.name} marketing FAQs`} />

      <InquirySection defaultIndustry={industryLabel} title={`Grow your ${ind.name === "Other Industries" ? "" : ind.name.toLowerCase() + " "}business with us`} />

      <section className="pt-20 sm:pt-28">
        <div className="container-x">
          <BigLinks
            label="Other industries"
            links={industries.filter((x) => x.slug !== ind.slug).map((x) => ({ href: `/industries/${x.slug}`, label: x.name }))}
          />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
