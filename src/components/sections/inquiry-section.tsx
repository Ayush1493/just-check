import { ArrowUpRight, Clock } from "lucide-react";
import { getSettings } from "@/lib/data";
import { digits, whatsappLink } from "@/lib/utils";
import { QuickInquiryForm } from "../forms/quick-inquiry-form";
import { WhatsAppIcon } from "../icons";

export async function InquirySection({
  defaultService,
  defaultIndustry,
  title = "Let's grow your business.",
  text = "Tell us a little about your business. We'll call you back and recommend the right plan in a free, no-obligation consultation.",
}: {
  defaultService?: string;
  defaultIndustry?: string;
  title?: string;
  text?: string;
}) {
  const s = await getSettings();
  const words = title.trim().split(" ");
  const last = words.pop();

  return (
    <section id="consultation" className="scroll-mt-20 px-3 py-6 sm:px-5">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-600 py-20 text-white sm:py-24">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(214_255_79/0.28),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(21_12_42/0.5),transparent)]" />
        <div className="container-x relative grid gap-14 lg:grid-cols-12">
          <div data-reveal className="flex flex-col lg:col-span-6">
            <span className="eyebrow text-white/80 before:bg-zest before:ring-zest/20">Free business consultation</span>
            <h2 className="display-lg mt-5 text-white">
              {words.join(" ")} <span className="accent text-zest">{last}</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">{text}</p>
            <ol className="mt-10 space-y-4 text-white/85">
              {["We call you within one business day", "A free strategy discussion around your goals", "Clear pricing, with ad spend kept separate"].map((t, i) => (
                <li key={t} className="flex items-center gap-4">
                  <span className="num flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-xs">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
            <div className="mt-auto grid gap-3 pt-12 sm:grid-cols-2">
              <a
                href={whatsappLink(s.whatsapp, s.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/20 transition hover:bg-white hover:text-ink"
              >
                <span className="flex items-center gap-3 font-medium">
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp us
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
              <a
                href={`tel:+${digits(s.phone)}`}
                className="group flex items-center justify-between rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/20 transition hover:bg-white hover:text-ink"
              >
                <span className="font-medium">{s.phone}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/60">
              <Clock className="h-4 w-4" /> {s.businessHours}
            </p>
          </div>
          <div data-reveal className="rounded-[2rem] bg-white p-6 text-ink shadow-lift sm:p-9 lg:col-span-6">
            <h3 className="text-2xl font-semibold">Get your free consultation</h3>
            <p className="mb-7 mt-1 text-sm text-muted">Takes less than a minute.</p>
            <QuickInquiryForm defaultService={defaultService} defaultIndustry={defaultIndustry} />
          </div>
        </div>
      </div>
    </section>
  );
}
