import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BarChart3 } from "lucide-react";
import type { CaseStudy } from "@/lib/types";

export function CaseStudyCard({ cs, i = 0 }: { cs: CaseStudy; i?: number }) {
  return (
    <Link
      href={`/work/${cs.slug}`}
      data-reveal
      style={{ transitionDelay: `${i * 80}ms` }}
      className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-100 to-brand-200">
        {cs.cover_url ? (
          <Image
            src={cs.cover_url}
            alt={cs.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-500">
            <BarChart3 className="h-12 w-12" />
          </div>
        )}
        {cs.industry && (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
            {cs.industry}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {cs.client && <p className="text-xs font-semibold uppercase tracking-wider text-muted">{cs.client}</p>}
        <h3 className="mt-1.5 text-lg font-bold leading-snug">{cs.title}</h3>
        {cs.summary && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{cs.summary}</p>}
        {cs.metrics && cs.metrics.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-brand-100 pt-5">
            {cs.metrics.slice(0, 2).map((m) => (
              <div key={m.label}>
                <dd className="font-display text-xl font-bold text-brand-700">{m.value}</dd>
                <dt className="text-xs text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
          Read case study <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
