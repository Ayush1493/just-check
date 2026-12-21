import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { getSettings } from "@/lib/data";
import { digits, whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "../icons";

/** Closing call to action: oversized type and a big round button. */
export async function CtaBand({
  title = "Ready to scale your brand?",
  text = "Let's schedule a free strategy call and build a growth plan around your business goals.",
}: {
  title?: string;
  text?: string;
}) {
  const s = await getSettings();
  const words = title.trim().split(" ");
  const last = words.pop();
  return (
    <section className="section overflow-hidden">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-8">
          <h2 className="display-lg">
            {words.join(" ")} <span className="accent text-brand-600">{last}</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{text}</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
            <a
              href={whatsappLink(s.whatsapp, s.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-ink pb-0.5 hover:border-brand-600 hover:text-brand-600"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp us
            </a>
            <a href={`tel:+${digits(s.phone)}`} className="inline-flex items-center gap-2 border-b border-ink pb-0.5 hover:border-brand-600 hover:text-brand-600">
              <Phone className="h-4 w-4" /> {s.phone}
            </a>
          </div>
        </div>
        <div data-reveal className="flex justify-center lg:col-span-4 lg:justify-end">
          <Link
            href="/contact"
            className="group relative flex h-52 w-52 items-center justify-center rounded-full bg-ink text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-brand-600 sm:h-60 sm:w-60"
          >
            <span className="absolute inset-3 rounded-full border border-dashed border-white/25 transition-transform duration-[2s] group-hover:rotate-180" />
            <span className="flex flex-col items-center gap-2 text-center">
              <ArrowUpRight className="h-8 w-8 text-zest transition-transform duration-500 group-hover:rotate-45" />
              <span className="font-display text-xl font-semibold leading-tight">
                Book a free
                <br />
                strategy call
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
