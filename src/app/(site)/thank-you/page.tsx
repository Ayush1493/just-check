import type { Metadata } from "next";
import { CalendarCheck, CheckCircle2, ClipboardList, PhoneCall } from "lucide-react";
import { getSettings } from "@/lib/data";
import { digits, whatsappLink } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons";
import { LeadConversion } from "./lead-conversion";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for contacting Advolv Media.",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage() {
  const s = await getSettings();
  const next = [
    { Icon: ClipboardList, title: "We review your details", text: "Our team looks at your business, industry and goals." },
    { Icon: PhoneCall, title: "We contact you", text: `Expect a call or WhatsApp message during business hours (${s.businessHours}).` },
    { Icon: CalendarCheck, title: "Free consultation", text: "We discuss your goals and recommend the right plan, with no obligation." },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-lavender to-white py-16 sm:py-24">
      <LeadConversion />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-300/30 blur-3xl" />
      <div className="container-x relative max-w-3xl text-center">
        <span className="mx-auto flex h-20 w-20 animate-fade-up items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-8 ring-emerald-50">
          <CheckCircle2 className="h-10 w-10" />
        </span>
        <h1 className="mt-8 text-4xl font-extrabold sm:text-5xl">Thank you! We&apos;ve received your inquiry.</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
          Our team will contact you shortly to understand your requirements. Want a faster response? Message us on WhatsApp or call us now.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href={whatsappLink(s.whatsapp, "Hi Advolv Media, I just submitted an inquiry on your website.")} variant="whatsapp" size="lg">
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
          </LinkButton>
          <LinkButton href={`tel:+${digits(s.phone)}`} variant="secondary" size="lg">
            <PhoneCall className="h-4 w-4" /> Call {s.phone}
          </LinkButton>
        </div>

        <ol className="mt-16 grid gap-5 text-left sm:grid-cols-3">
          {next.map(({ Icon, title, text }, i) => (
            <li key={title} className="card p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-600">Step {i + 1}</p>
              <h2 className="mt-1 font-bold">{title}</h2>
              <p className="mt-1.5 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm font-semibold">
          <LinkButton href="/services" variant="ghost">
            Explore services
          </LinkButton>
          <LinkButton href="/blog" variant="ghost">
            Read our blog
          </LinkButton>
          <LinkButton href="/" variant="ghost">
            Back to home
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
