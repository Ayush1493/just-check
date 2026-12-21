import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrubText } from "../ui/scrub-text";

/** Brand idea, revealed word by word on scroll, with a spinning "dual engine" badge. */
export function Manifesto() {
  return (
    <section id="manifesto" className="section scroll-mt-24">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="flex items-start justify-between gap-6 lg:col-span-3 lg:flex-col lg:justify-start">
          <span className="eyebrow">The idea behind Advolv</span>
          <SpinBadge />
        </div>
        <div className="lg:col-span-9">
          <ScrubText
            className="font-display text-[clamp(1.75rem,4.2vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.035em]"
            text="Most agencies pick a side: pretty content or hard numbers. We run *both* engines together, so your brand earns *trust* on social while paid campaigns turn that attention into *leads* you can actually call."
          />
          <div data-reveal className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
            <Link href="/about" className="group inline-flex items-center gap-1.5 border-b border-ink pb-0.5 hover:text-brand-600 hover:border-brand-600">
              How we work <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link href="/work" className="group inline-flex items-center gap-1.5 border-b border-ink pb-0.5 hover:text-brand-600 hover:border-brand-600">
              See our work <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SpinBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-32 w-32 shrink-0 sm:h-36 sm:w-36 ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-ink font-display text-[17px] font-semibold uppercase" textLength={486} lengthAdjust="spacing">
          <textPath href="#badge-circle">Organic trust ✺ Paid performance ✺ </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-zest font-serif text-2xl italic">
        ×2
      </span>
    </div>
  );
}
