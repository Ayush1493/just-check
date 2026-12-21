import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, CalendarRange, Target } from "lucide-react";
import { getCaseStudies, getCaseStudy } from "@/lib/data";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Markdown } from "@/components/markdown";
import { PageSkeleton } from "@/components/ui/page-skeleton";

export async function generateStaticParams() {
  const items = await getCaseStudies();
  // Cache Components needs at least one param; the placeholder resolves to 404.
  return items.length ? items.map((c) => ({ slug: c.slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cs = await getCaseStudy(slug);
  if (!cs) return { title: "Case study not found" };
  return {
    title: `${cs.title}: Case Study`,
    description: cs.summary ?? undefined,
    alternates: { canonical: `/work/${cs.slug}` },
    openGraph: { title: cs.title, description: cs.summary ?? undefined, images: cs.cover_url ? [cs.cover_url] : undefined },
  };
}

export default function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CaseStudyContent params={props.params} />
    </Suspense>
  );
}

async function CaseStudyContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = await getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/work", label: "Our Work" },
          { href: `/work/${cs.slug}`, label: cs.title },
        ]}
        eyebrow={[cs.industry, cs.client].filter(Boolean).join(" · ") || "Case Study"}
        title={cs.title}
        intro={cs.summary}
      />

      <section className="pb-16">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {cs.cover_url && (
              <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl shadow-lift">
                <Image src={cs.cover_url} alt={cs.title} fill priority sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
              </div>
            )}
            {cs.objective && (
              <>
                <h2 className="text-2xl font-bold">Objective</h2>
                <Markdown className="mt-3">{cs.objective}</Markdown>
              </>
            )}
            {cs.strategy && (
              <>
                <h2 className="mt-10 text-2xl font-bold">Strategy</h2>
                <Markdown className="mt-3">{cs.strategy}</Markdown>
              </>
            )}
            {cs.results && (
              <>
                <h2 className="mt-10 text-2xl font-bold">Results</h2>
                <Markdown className="mt-3">{cs.results}</Markdown>
              </>
            )}
            {cs.gallery && cs.gallery.length > 0 && (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {cs.gallery.map((src) => (
                  <div key={src} className="relative aspect-square overflow-hidden rounded-2xl bg-brand-50">
                    <Image src={src} alt={`${cs.title} creative`} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
            <Link href="/work" className="mt-12 inline-flex items-center gap-2 font-semibold text-brand-700 hover:underline">
              <ArrowLeft className="h-4 w-4" /> All case studies
            </Link>
          </article>

          <aside className="space-y-5 lg:col-span-4">
            <div className="card sticky top-24 p-6">
              {cs.metrics && cs.metrics.length > 0 && (
                <dl className="grid grid-cols-2 gap-4">
                  {cs.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl bg-lavender p-4">
                      <dd className="font-display text-2xl font-bold text-brand-700">{m.value}</dd>
                      <dt className="mt-1 text-xs text-muted">{m.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
              <ul className="mt-6 space-y-4 text-sm">
                {cs.period && (
                  <li className="flex gap-3">
                    <CalendarRange className="h-5 w-5 shrink-0 text-brand-600" />
                    <span>
                      <span className="block font-semibold">Measurement period</span>
                      <span className="text-muted">{cs.period}</span>
                    </span>
                  </li>
                )}
                {cs.services && cs.services.length > 0 && (
                  <li className="flex gap-3">
                    <Target className="h-5 w-5 shrink-0 text-brand-600" />
                    <span>
                      <span className="block font-semibold">Services provided</span>
                      <span className="text-muted">{cs.services.join(", ")}</span>
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand title="Want results like these?" />
    </>
  );
}
