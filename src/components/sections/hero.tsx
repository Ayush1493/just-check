import { ArrowDown, ArrowRight } from "lucide-react";
import type { SiteSettings } from "@/lib/site";
import { services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import { LinkButton } from "../ui/button";
import { Marquee, Star } from "../ui/marquee";

export function Hero({ settings }: { settings: SiteSettings }) {
  const s = settings.stats;
  const pick = (i: number) => s[i] ?? s[0];

  return (
    <section className="relative overflow-hidden">
      {/* Ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[20%] -top-[30%] h-[70rem] w-[70rem] rounded-full bg-[radial-gradient(closest-side,rgb(134_87_245/0.22),transparent)]" />
        <div className="absolute -left-[25%] top-[35%] h-[45rem] w-[45rem] rounded-full bg-[radial-gradient(closest-side,rgb(214_255_79/0.2),transparent)]" />
      </div>

      <div className="container-x relative pt-8 sm:pt-12 lg:pt-14">
        <div className="flex animate-fade-up flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <span className="eyebrow">Performance marketing studio · India</span>
          <span className="hidden sm:inline">
            <span className="font-medium text-ink">{pick(0).value} years</span> running ads ·{" "}
            <span className="font-medium text-ink">{settings.clientsCount}</span> clients
          </span>
        </div>

        <div className="grid items-end gap-14 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <div className="lg:col-span-7">
        <h1 className="display-xl mt-8 text-[14.5vw] sm:mt-10 sm:text-[clamp(3.1rem,10.5vw,10rem)] lg:text-[clamp(5rem,7.4vw,8.25rem)]">
          <span className="block animate-fade-up [animation-delay:60ms]">Ads that</span>
          <span className="flex animate-fade-up items-center gap-[0.12em] [animation-delay:140ms]">
            <span className="accent pr-[0.06em] text-brand-600">evolve</span>
            {/* Inline signature: a pill with bars that keep growing */}
            <span
              aria-hidden
              className="relative inline-flex h-[0.62em] w-[1.5em] items-end gap-[0.045em] overflow-hidden rounded-full bg-ink px-[0.14em] pb-[0.1em] pt-[0.12em]"
            >
              {[30, 45, 38, 62, 55, 80, 96].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-full bg-gradient-to-t from-brand-500 to-zest"
                  style={{ height: `${h}%`, animation: `fade-up 0.9s ${0.5 + i * 0.08}s cubic-bezier(0.16,1,0.3,1) both` }}
                />
              ))}
            </span>
          </span>
          <span className="block animate-fade-up [animation-delay:220ms]">as you grow.</span>
        </h1>

          <div className="mt-10 animate-fade-up sm:mt-12 [animation-delay:320ms]">
            <p className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
              More{" "}
              <span className="ticker text-brand-600">
                <span>qualified leads.</span>
                <span>site visits.</span>
                <span>admissions.</span>
                <span>table bookings.</span>
              </span>
              <br />
              Less guesswork.
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Meta ads, social media, AI-search visibility and websites built to convert, run by one team that watches the numbers
              every day.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton href="#consultation" size="lg">
                Get a free consultation <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/services" variant="secondary" size="lg">
                See what we do
              </LinkButton>
            </div>
          </div>
        </div>

          {/* Campaign card: built from the agency's reported figures */}
          <div className="relative animate-fade-up lg:col-span-5 lg:mb-4 [animation-delay:420ms]">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white shadow-lift sm:p-8">
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:44px_44px]"
              />
              <div className="relative flex items-center justify-between gap-3 text-xs text-white/60">
                <span>Lead generation · Facebook & Instagram</span>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 px-2.5 py-1 text-white">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zest opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-zest" />
                  </span>
                  Optimising
                </span>
              </div>
              <div className="relative mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-white/60">{pick(3).label}</p>
                  <p className="num font-display text-5xl font-semibold tracking-tight sm:text-6xl">{pick(3).value}</p>
                </div>
                <p className="max-w-[10rem] text-right text-xs leading-snug text-white/50">{pick(3).note ?? "Reported average range"}</p>
              </div>
              <svg viewBox="0 0 400 140" className="relative mt-4 h-32 w-full sm:h-36" preserveAspectRatio="none" aria-hidden>
                <defs>
                  <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#8657f5" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#8657f5" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="hero-line" x1="0" x2="1">
                    <stop offset="0" stopColor="#a384fb" />
                    <stop offset="1" stopColor="#d6ff4f" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 120 C40 116 60 104 90 106 S140 86 170 88 S220 60 250 66 S300 40 330 34 S380 12 400 8 L400 140 L0 140 Z"
                  fill="url(#hero-area)"
                  className="animate-fade-up [animation-delay:900ms]"
                />
                <path
                  d="M0 120 C40 116 60 104 90 106 S140 86 170 88 S220 60 250 66 S300 40 330 34 S380 12 400 8"
                  fill="none"
                  stroke="url(#hero-line)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={1}
                  className="draw"
                />
              </svg>
              <dl className="relative mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                {[1, 2, 4].map((i) => (
                  <div key={i} className="flex flex-col-reverse">
                    <dt className="mt-0.5 text-[11px] leading-tight text-white/50 sm:text-xs">{pick(i).label}</dt>
                    <dd className="num font-display text-xl font-semibold sm:text-2xl">{pick(i).value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div
              className="absolute -left-3 -top-7 hidden animate-float rounded-2xl bg-zest px-4 py-3 text-ink shadow-lift sm:block lg:-left-10"
              style={{ ["--r" as string]: "-6deg" }}
            >
              <p className="font-display text-2xl font-semibold leading-none">{pick(0).value} yrs</p>
              <p className="mt-1 text-xs font-medium">of ads that work</p>
            </div>
            <div
              className="absolute -bottom-6 -right-3 hidden animate-float rounded-2xl border border-ink/5 bg-white px-4 py-3 shadow-lift [animation-delay:1.4s] sm:block"
              style={{ ["--r" as string]: "4deg" }}
            >
              <p className="font-display text-2xl font-semibold leading-none">{settings.clientsCount}</p>
              <p className="mt-1 text-xs text-muted">clients across {industries.length}+ industries</p>
            </div>
          </div>
        </div>

        <a href="#manifesto" className="absolute bottom-2 left-0 hidden items-center gap-2 text-xs text-muted transition hover:text-ink lg:flex lg:left-10">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" /> Scroll to explore
        </a>
      </div>

      {/* Crossed tape strips */}
      <div className="relative h-40 sm:h-44">
        <div className="absolute inset-x-[-5%] top-4 z-10 -rotate-2 sm:top-6 bg-brand-600 py-3 text-white shadow-lift sm:py-4">
          <Marquee speed={45}>
            {services.map((sv) => (
              <span key={sv.slug} className="flex items-center gap-6 px-6 font-display text-2xl font-semibold tracking-tight sm:text-4xl">
                {sv.name} <Star className="text-zest" />
              </span>
            ))}
          </Marquee>
        </div>
        <div className="absolute inset-x-[-5%] top-[5.25rem] rotate-[1.5deg] bg-zest py-2.5 text-ink sm:top-20 sm:py-3">
          <Marquee speed={55} reverse>
            {industries.map((ind) => (
              <span key={ind.slug} className="flex items-center gap-5 px-5 text-base font-medium sm:text-lg">
                {ind.name} <Star className="text-brand-600" />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
