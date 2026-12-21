import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Sticky heading on the left, steps on the right with a line that fills as you scroll. */
export function Process({
  steps,
  eyebrow = "How we work",
  title = "A simple, proven process",
  description = "From understanding your business to improving results month after month, every step is transparent.",
  tinted = true,
}: {
  steps: { title: string; text: string }[];
  eyebrow?: string;
  title?: string;
  description?: string;
  tinted?: boolean;
}) {
  return (
    <section className={cn("section", tinted && "bg-white")}>
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div data-reveal className="lg:sticky lg:top-32">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="display-md mt-5">{title}</h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">{description}</p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-sm font-medium hover:border-brand-600 hover:text-brand-600"
            >
              Start with step one <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <ol className="relative lg:col-span-7">
          <span aria-hidden className="absolute bottom-10 left-[27px] top-2 w-0.5 bg-ink/10">
            <span className="scrub-fill absolute inset-0 bg-gradient-to-b from-brand-600 to-zest" />
          </span>
          {steps.map((s, i) => (
            <li key={s.title} data-reveal className="relative grid grid-cols-[56px_1fr] gap-6 pb-14 last:pb-0 sm:gap-8">
              <span className={cn("num relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-ink font-display text-lg font-semibold text-white ring-8", tinted ? "ring-white" : "ring-paper")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-2.5">
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
