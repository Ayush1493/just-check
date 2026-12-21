import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/lib/data";
import { digits, whatsappLink } from "@/lib/utils";
import { PageHero } from "@/components/sections/page-hero";
import { DetailedInquiryForm } from "@/components/forms/detailed-inquiry-form";
import { WhatsAppIcon } from "@/components/icons";
import { Faq } from "@/components/sections/faq";
import { homeFaqs } from "@/lib/content/home";

export const metadata: Metadata = {
  title: "Contact Us: Free Business Consultation",
  description:
    "Tell us about your business and goals. Advolv Media will contact you for a free consultation on Meta ads, social media, AI visibility or website development.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const s = await getSettings();
  const channels = [
    { Icon: Phone, label: "Call us", value: s.phone, href: `tel:+${digits(s.phone)}` },
    { Icon: WhatsAppIcon, label: "WhatsApp", value: s.whatsapp, href: whatsappLink(s.whatsapp, s.whatsappMessage), external: true },
    { Icon: Mail, label: "Email", value: s.email, href: `mailto:${s.email}` },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ href: "/contact", label: "Contact Us" }]}
        eyebrow="Contact Us"
        title="Let's discuss how we can grow your business"
        intro="Share your requirements below and our team will get back to you. Prefer to talk now? Call or WhatsApp us directly."
      />
      <section className="pb-20">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <aside className="space-y-4 lg:col-span-4">
            {channels.map(({ Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="card group flex items-center gap-4 p-5 transition hover:border-brand-300 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
                  <span className="block truncate font-semibold text-ink">{value}</span>
                </span>
              </a>
            ))}
            {s.address && (
              <div className="card flex gap-4 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Office</span>
                  <span className="block font-medium text-ink">{s.address}</span>
                  {s.mapUrl && (
                    <a href={s.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm font-semibold text-brand-700 hover:underline">
                      Get directions →
                    </a>
                  )}
                </span>
              </div>
            )}
            <div className="card flex gap-4 p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Clock className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Business hours</span>
                <span className="block font-medium text-ink">{s.businessHours}</span>
              </span>
            </div>
          </aside>

          <div className="card p-6 shadow-lift sm:p-10 lg:col-span-8">
            <h2 className="text-2xl font-bold">Detailed business requirement form</h2>
            <p className="mb-8 mt-2 text-muted">Six quick steps (about 2 minutes) so we can prepare useful recommendations for your consultation.</p>
            <DetailedInquiryForm />
          </div>
        </div>
      </section>
      <Faq page="home" fallback={homeFaqs} tinted />
    </>
  );
}
