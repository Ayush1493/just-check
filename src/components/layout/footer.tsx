import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/site";
import { services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import { digits, whatsappLink } from "@/lib/utils";
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon, YoutubeIcon } from "../icons";
import { Logo } from "./logo";
import { CurrentYear } from "./current-year";

const explore = [
  { href: "/services", label: "Services", text: "Social, Meta ads, AI search & websites" },
  { href: "/industries", label: "Industries", text: "Playbooks for your kind of customer" },
  { href: "/work", label: "Our work", text: "Campaigns and the results behind them" },
  { href: "/about", label: "About us", text: "The people and the dual-engine idea" },
];

export function Footer({ settings }: { settings: SiteSettings }) {
  const socials = [
    { href: settings.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: settings.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: settings.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: settings.social.youtube, label: "YouTube", Icon: YoutubeIcon },
  ].filter((s) => s.href);

  return (
    <footer className="px-3 pb-24 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-night text-white">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(118_55_235/0.35),transparent)]" />

        <div className="container-x relative pt-16 sm:pt-20">
          {/* Keep exploring */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Keep <span className="accent text-zest">exploring</span>
            </p>
            <Link href="/blog" className="group inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white">
              Read the blog <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
          </div>
          <nav aria-label="Explore" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                className="group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 ring-1 ring-white/10 transition-colors duration-500 hover:bg-zest hover:text-ink hover:ring-zest"
              >
                <ArrowUpRight className="h-6 w-6 self-end transition-transform duration-500 group-hover:rotate-45" />
                <span>
                  <span className="block font-display text-2xl font-semibold tracking-tight">{e.label}</span>
                  <span className="mt-1 block text-sm text-white/50 transition-colors group-hover:text-ink/70">{e.text}</span>
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-16 grid gap-12 border-t border-white/10 pt-14 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Logo logoUrl={settings.logoUrl} name={settings.name} light />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">{settings.description}</p>
              <p className="mt-4 font-serif text-xl italic text-brand-300">{settings.tagline}</p>
              {socials.length > 0 && (
                <div className="mt-6 flex gap-2">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/15 transition hover:bg-white hover:text-ink"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-sm font-medium text-white/40">Services</h3>
              <ul className="mt-5 space-y-3 text-[15px]">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-white/80 transition hover:text-zest">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-medium text-white/40">Industries</h3>
              <ul className="mt-5 space-y-3 text-[15px]">
                {industries.map((i) => (
                  <li key={i.slug}>
                    <Link href={`/industries/${i.slug}`} className="text-white/80 transition hover:text-zest">
                      {i.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-sm font-medium text-white/40">Get in touch</h3>
              <ul className="mt-5 space-y-4 text-[15px]">
                <li>
                  <a href={`tel:+${digits(settings.phone)}`} className="flex items-start gap-3 text-white/80 hover:text-zest">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/40" /> {settings.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink(settings.whatsapp, settings.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-white/80 hover:text-zest"
                  >
                    <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/40" /> WhatsApp {settings.whatsapp}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${settings.email}`} className="flex items-start gap-3 break-all text-white/80 hover:text-zest">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/40" /> {settings.email}
                  </a>
                </li>
                {settings.address && (
                  <li className="flex items-start gap-3 text-white/60">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/40" /> {settings.address}
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center">
            <p>
              © <CurrentYear /> {settings.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms & conditions
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <p
          aria-hidden
          className="pointer-events-none -mb-[5vw] select-none bg-gradient-to-b from-white/[0.14] to-white/0 bg-clip-text text-center font-display text-[23vw] font-semibold leading-[0.8] tracking-[-0.07em] text-transparent"
        >
          advolv
        </p>
      </div>
    </footer>
  );
}
