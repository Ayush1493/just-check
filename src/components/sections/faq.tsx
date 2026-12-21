import Link from "next/link";
import { Plus } from "lucide-react";
import type { Faq as FaqItem } from "@/lib/content/services";
import { getFaqs } from "@/lib/data";
import { jsonLd } from "@/lib/utils";
import { cn } from "@/lib/utils";

export async function Faq({
  page,
  fallback,
  title = "Questions, answered.",
  tinted = false,
}: {
  page: string;
  fallback: FaqItem[];
  title?: string;
  tinted?: boolean;
}) {
  const faqs = await getFaqs(page, fallback);
  if (!faqs.length) return null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <section className={cn("section", tinted && "bg-white")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div data-reveal className="lg:sticky lg:top-32">
            <span className="eyebrow">FAQs</span>
            <h2 className="display-md mt-5">{title}</h2>
            <p className="mt-6 max-w-sm leading-relaxed text-muted">
              Still unsure?{" "}
              <Link href="/contact" className="font-medium text-ink underline decoration-brand-600 decoration-2 underline-offset-4 hover:text-brand-600">
                Ask us directly
              </Link>
              . We reply within a business day.
            </p>
          </div>
        </div>
        <div className="border-b border-ink/10 lg:col-span-8">
          {faqs.map((f, i) => (
            <details
              key={f.question}
              data-reveal
              className="group border-t border-ink/10"
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer list-none items-start gap-5 py-7 [&::-webkit-details-marker]:hidden">
                <span className="num mt-1.5 text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-display text-xl font-medium tracking-tight transition-colors group-hover:text-brand-600 sm:text-2xl">
                  {f.question}
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-all duration-500 group-open:rotate-[135deg] group-open:border-ink group-open:bg-ink group-open:text-white">
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="-mt-2 max-w-2xl pb-8 pl-10 leading-relaxed text-muted sm:pr-16">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
