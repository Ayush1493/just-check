import type { Stat } from "@/lib/site";
import { marketingExpertise } from "@/lib/content/home";
import { CountUp } from "../ui/count-up";
import { Marquee, Star } from "../ui/marquee";

/** Dark "numbers" panel: big counters that run up when scrolled into view. */
export function StatsBand({ stats, showExpertise = false }: { stats: Stat[]; showExpertise?: boolean }) {
  return (
    <section className="px-3 sm:px-5">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-night py-20 text-white sm:py-28">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(118_55_235/0.45),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-60 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(214_255_79/0.12),transparent)]" />
        <div className="container-x relative">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div data-reveal className="lg:col-span-7">
              <span className="eyebrow text-brand-300">Campaign performance · B2B & B2C</span>
              <h2 className="display-lg mt-5 text-white">
                Numbers we&apos;ve <span className="accent text-zest">earned.</span>
              </h2>
            </div>
            <p data-reveal className="max-w-sm text-white/55 lg:col-span-4 lg:col-start-9">
              Across Facebook & Instagram advertising for clients in real estate, education, solar, manufacturing, food and more.
            </p>
          </div>

          <dl className="mt-16 grid sm:grid-cols-2 lg:mt-20">
            {stats.map((s, i) => (
              <div
                key={s.label}
                data-reveal
                style={{ transitionDelay: `${(i % 2) * 90}ms` }}
                className="group flex flex-col-reverse justify-between gap-2 border-t border-white/10 py-8 sm:pr-10 sm:even:border-l sm:even:pl-10 sm:even:pr-0 sm:last:odd:col-span-2 sm:last:odd:pr-0"
              >
                <dt className="flex items-baseline justify-between gap-4 text-white/60">
                  <span className="font-medium text-white/85">{s.label}</span>
                  {s.note && <span className="text-xs text-white/40">{s.note}</span>}
                </dt>
                <dd className="num font-display text-[clamp(3.25rem,8vw,7rem)] font-semibold leading-none tracking-[-0.05em] transition-colors duration-500 group-hover:text-zest">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {showExpertise && (
          <div className="relative mt-16 border-y border-white/10 py-5">
            <Marquee speed={35}>
              {marketingExpertise.map((m) => (
                <span key={m.title} className="flex items-center gap-6 px-6 font-display text-2xl font-medium tracking-tight text-white/80 sm:text-3xl">
                  {m.title}
                  <span className="rounded-full bg-zest px-2.5 py-0.5 font-sans text-xs font-semibold text-ink">{m.tag}</span>
                  <Star className="text-brand-400" />
                </span>
              ))}
            </Marquee>
          </div>
        )}
      </div>
    </section>
  );
}
