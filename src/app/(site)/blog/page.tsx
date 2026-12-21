import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Newspaper } from "lucide-react";
import { getPosts } from "@/lib/data";
import { PageHero } from "@/components/sections/page-hero";
import { InquirySection } from "@/components/sections/inquiry-section";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Practical articles on Meta ads, lead generation, social media marketing, websites and AI business visibility from the Advolv Media team.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        crumbs={[{ href: "/blog", label: "Blog" }]}
        eyebrow="Insights"
        title="Blog & insights"
        intro="Helpful, practical articles on digital marketing, paid advertising, social media, websites and AI visibility."
      />
      <section className="section pt-4">
        <div className="container-x">
          {!featured ? (
            <div className="card mx-auto max-w-2xl p-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <Newspaper className="h-7 w-7" />
              </span>
              <h2 className="mt-5 text-2xl font-bold">New articles coming soon</h2>
              <p className="mt-3 text-muted">We&apos;re writing guides on Meta ads, lead generation and AI visibility. Check back shortly.</p>
            </div>
          ) : (
            <>
              <Link href={`/blog/${featured.slug}`} data-reveal className="card group grid overflow-hidden transition hover:shadow-lift md:grid-cols-2">
                <div className="relative aspect-[16/10] bg-gradient-to-br from-brand-200 to-brand-400 md:aspect-auto md:min-h-80">
                  {featured.cover_url && (
                    <Image src={featured.cover_url} alt={featured.title} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  )}
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-12">
                  <span className="eyebrow w-fit">Latest</span>
                  <h2 className="mt-4 text-2xl font-bold leading-snug group-hover:text-brand-700 lg:text-3xl">{featured.title}</h2>
                  {featured.excerpt && <p className="mt-3 line-clamp-3 text-muted">{featured.excerpt}</p>}
                  <p className="mt-5 text-sm text-muted">{featured.published_at ? formatDate(featured.published_at) : ""}</p>
                </div>
              </Link>
              {rest.length > 0 && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p, i) => (
                    <Link key={p.id} href={`/blog/${p.slug}`} data-reveal style={{ transitionDelay: `${i * 60}ms` }} className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
                      <div className="relative aspect-[16/10] bg-gradient-to-br from-brand-100 to-brand-300">
                        {p.cover_url && <Image src={p.cover_url} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />}
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        {p.tags && p.tags[0] && <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">{p.tags[0]}</span>}
                        <h3 className="mt-2 text-lg font-bold leading-snug group-hover:text-brand-700">{p.title}</h3>
                        {p.excerpt && <p className="mt-2 line-clamp-2 text-sm text-muted">{p.excerpt}</p>}
                        <span className="mt-auto flex items-center justify-between pt-5 text-sm text-muted">
                          {p.published_at ? formatDate(p.published_at) : ""}
                          <ArrowUpRight className="h-4 w-4 text-brand-600" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
      <InquirySection />
    </>
  );
}
