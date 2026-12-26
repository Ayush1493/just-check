/**
 * Default site settings. Every value here can be overridden from
 * /admin/settings once Supabase is connected. Replace the placeholder
 * contact details before launch.
 */
export type Stat = { value: string; label: string; note?: string };

export type SiteSettings = {
  name: string;
  tagline: string;
  description: string;
  logoUrl: string;
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  leadNotifyEmail: string;
  address: string;
  mapUrl: string;
  businessHours: string;
  social: {
    instagram: string;
    facebook: string;
    linkedin: string;
    youtube: string;
  };
  clientsCount: string;
  stats: Stat[];
  analytics: {
    ga4Id: string;
    gtmId: string;
    metaPixelId: string;
  };
};

export const defaultSettings: SiteSettings = {
  name: "Advolv Media",
  tagline: "Ads that evolve as you grow.",
  description:
    "Advolv Media is a digital marketing agency providing social media marketing, Meta advertising, ChatGPT business listing & ads, and website development for growing businesses.",
  logoUrl: "",
  // PLACEHOLDERS: replace with official details (or edit in /admin/settings).
  phone: "+91 97120 89571",
  whatsapp: "+91 97120 89571",
  whatsappMessage: "Hi Advolv Media, I'd like to know more about your digital marketing services.",
  email: "hello@advolvmedia.online",
  leadNotifyEmail: "",
  address: "", // shown only when set (footer, contact page, Google business info)
  mapUrl: "",
  businessHours: "Mon – Sat, 10:00 AM – 7:00 PM",
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
  clientsCount: "100+",
  stats: [
    { value: "4.5+", label: "Years of experience" },
    { value: "10,000+", label: "Ad campaigns run", note: "Campaigns managed" },
    { value: "10M+", label: "Leads & engagement", note: "Combined results" },
    { value: "₹25–30", label: "Cost per result", note: "Reported average range" },
    { value: "₹50Cr+", label: "Revenue generated", note: "Client business revenue" },
  ],
  analytics: {
    ga4Id: "",
    gtmId: "GTM-W6RL67K3", // Advolv Media Google Tag Manager container
    metaPixelId: "1034319255861117", // Advolv Media Meta Pixel
  },
};

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services", menu: "services" as const },
  { href: "/industries", label: "Industries", menu: "industries" as const },
  { href: "/work", label: "Our Work" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

/** Merge a partial settings object (from the database) over the defaults. */
export function mergeSettings(partial: Partial<SiteSettings> | null | undefined): SiteSettings {
  if (!partial) return defaultSettings;
  const clean = <T extends object>(o: T | undefined) =>
    Object.fromEntries(Object.entries(o ?? {}).filter(([, v]) => v !== "" && v != null)) as Partial<T>;
  return {
    ...defaultSettings,
    ...clean(partial),
    social: { ...defaultSettings.social, ...(partial.social ?? {}) },
    analytics: { ...defaultSettings.analytics, ...(partial.analytics ?? {}) },
    stats: partial.stats && partial.stats.length ? partial.stats : defaultSettings.stats,
  };
}
