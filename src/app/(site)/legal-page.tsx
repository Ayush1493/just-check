import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/page-hero";

export function LegalPage({ title, href, updated, children }: { title: string; href: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ href, label: title }]} title={title} intro={`Last updated: ${updated}`} />
      <section className="pb-20">
        <div className="container-x max-w-3xl">
          <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Template notice:</strong> this page is a starting template. Have it reviewed and completed with your registered
            business details before launch.
          </div>
          <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-ink prose-p:text-ink/80 prose-li:text-ink/80 prose-a:text-brand-700">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
