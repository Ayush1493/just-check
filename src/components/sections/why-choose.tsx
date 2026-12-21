import { whyChoose } from "@/lib/content/home";
import { SectionHeading } from "../ui/section-heading";
import { cn } from "@/lib/utils";

/** Asymmetric bento: the dual-engine idea gets the big tile, reasons fill the rest. */
export function WhyChoose() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading
          align="left"
          eyebrow="Why Advolv Media"
          title={
            <>
              A growth partner, <span className="accent text-brand-600">not</span> a vendor.
            </>
          }
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto_auto]">
          <div
            data-reveal
            className="relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:col-span-2 lg:row-span-2 lg:p-10"
          >
            <div>
              <p className="text-sm text-white/50">The dual-engine advantage</p>
              <p className="mt-3 max-w-md font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
                Organic trust <span className="accent text-brand-300">+</span> high-intent paid ads. One team, one plan.
              </p>
            </div>
            {/* Venn: the overlap is where leads happen */}
            <div aria-hidden className="relative mx-auto mt-10 flex h-48 w-full max-w-sm items-center justify-center sm:h-56">
              <span className="absolute left-[8%] flex h-44 w-44 animate-float items-center justify-start rounded-full border border-white/25 bg-brand-600/50 pl-6 text-xs font-medium backdrop-blur-sm sm:h-52 sm:w-52">
                Organic
                <br />
                trust
              </span>
              <span
                className="absolute right-[8%] flex h-44 w-44 animate-float items-center justify-end rounded-full border border-white/25 bg-white/[0.06] pr-6 text-right text-xs font-medium [animation-delay:1.2s] sm:h-52 sm:w-52"
              >
                Paid
                <br />
                performance
              </span>
              <span className="relative z-10 rounded-full bg-zest px-4 py-2 font-serif text-xl italic text-ink shadow-lift">leads</span>
            </div>
          </div>

          {whyChoose.map((w, i) => (
            <div
              key={w.title}
              data-reveal
              style={{ transitionDelay: `${i * 60}ms` }}
              className={cn(
                "group flex flex-col justify-between rounded-[2rem] p-7 transition-all duration-500 hover:-translate-y-1",
                i === 3 ? "bg-zest" : i === 0 ? "bg-brand-600 text-white" : "bg-white ring-1 ring-ink/[0.06] hover:shadow-soft",
                i >= 4 && "lg:col-span-2",
              )}
            >
              <span className={cn("num text-sm", i === 0 ? "text-white/50" : "text-ink/40")}>0{i + 1}</span>
              <div className="mt-10">
                <h3 className={cn("text-xl font-semibold leading-tight", i === 0 && "text-white")}>{w.title}</h3>
                <p className={cn("mt-2 text-sm leading-relaxed", i === 0 ? "text-white/70" : i === 3 ? "text-ink/75" : "text-muted")}>{w.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
