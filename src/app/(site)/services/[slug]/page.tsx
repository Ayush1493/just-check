import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AlertTriangle, ArrowRight, Check } from "lucide-react";
import { getService, services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import { serviceIcons } from "@/components/icons";
import { PageHero } from "@/components/sections/page-hero";
import { Process } from "@/components/sections/process";
import { Pricing } from "@/components/sections/pricing";
import { WorkResults } from "@/components/sections/work-results";
import { Faq } from "@/components/sections/faq";
import { InquirySection } from "@/components/sections/inquiry-section";
import { StatsBand } from "@/components/sections/stats-band";
import { ServiceCard } from "@/components/sections/services-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/button";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import { BigLinks, NumberedGrid } from "@/components/ui/numbered-grid";
import { getSettings } from "@/lib/data";
import { absoluteUrl, jsonLd } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.seoTitle, description: s.seoDescription, url: `/services/${s.slug}` },
  };
}

export default function ServicePage(props: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ServiceContent params={props.params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const settings = await getSettings();
  const Icon = serviceIcons[s.icon];
  const others = services.filter((x) => x.slug !== s.slug);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.seoDescription,
    serviceType: s.name,
    provider: { "@type": "Organization", name: settings.name, url: absoluteUrl("/") },
    areaServed: { "@type": "Country", name: "India" },
    url: absoluteUrl(`/services/${s.slug}`),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceLd)} />
      <PageHero
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${s.slug}`, label: s.name },
        ]}
        eyebrow={s.name}
        title={s.hero.title}
        intro={s.hero.intro}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <LinkButton href="#consultation" size="lg">
            Get a free consultation <ArrowRight className="h-4 w-4" />
          </LinkButton>
          {s.pricing && (
            <LinkButton href="#packages" variant="secondary" size="lg">
              View packages
            </LinkButton>
          )}
        </div>
      </PageHero>

      {s.disclaimer && (
        <div className="container-x -mt-4 mb-4">
          <p className="flex gap-3 rounded-[1.5rem] border border-dashed border-ink/20 p-5 text-sm leading-relaxed text-ink/80">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" /> {s.disclaimer}
          </p>
        </div>
      )}

      {/* Problems solved */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            align="left"
            eyebrow="Problems we solve"
            title={
              <>
                Sound <span className="accent text-brand-600">familiar?</span>
              </>
            }
            description="The challenges we hear most often, and exactly what this service is built to fix."
          />
          <NumberedGrid className="mt-14" items={s.problems} cols={s.problems.length >= 4 ? 4 : 3} tone="dark" />
        </div>
      </section>

      {/* Deliverables */}
      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zest text-ink">
                <Icon className="h-7 w-7" />
              </span>
              <SectionHeading className="mt-6" align="left" eyebrow="What you get" title="Solutions & deliverables" description={s.summary} />
              <ul data-reveal className="mt-8 space-y-3">
                {s.outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-3 font-medium">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <NumberedGrid className="lg:col-span-8" items={s.deliverables} cols={2} />
        </div>
      </section>

      <Process steps={s.process} title={`Our ${s.shortName.toLowerCase()} process`} tinted={false} />

      {s.slug === "meta-advertising" && <StatsBand stats={settings.stats} showExpertise />}

      {s.pricing && <Pricing block={s.pricing} serviceName={s.name} />}

      <WorkResults title={`${s.name} results`} />

      {/* Industries */}
      <section className="section">
        <div className="container-x">
          <BigLinks
            label={`${s.name} for your industry`}
            links={industries.map((ind) => ({ href: `/industries/${ind.slug}`, label: ind.name }))}
          />
        </div>
      </section>

      <Faq page={`service:${s.slug}`} fallback={s.faqs} tinted title={`${s.name} FAQs`} />

      <InquirySection defaultService={s.name} title={`Let's talk about ${s.name.toLowerCase()}`} />

      <section className="section">
        <div className="container-x">
          <SectionHeading align="left" eyebrow="Explore more" title={<>Other <span className="accent text-brand-600">services</span></>} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((o, i) => (
              <ServiceCard key={o.slug} service={o} i={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
