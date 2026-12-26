import { Suspense } from "react";
import { getSettings } from "@/lib/data";
import { Header, type HeaderMenus } from "@/components/layout/header";
import { services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";

const menus: HeaderMenus = {
  services: services.map((s) => ({ href: `/services/${s.slug}`, label: s.name, text: s.tagline, icon: s.icon })),
  industries: industries.map((i) => ({ href: `/industries/${i.slug}`, label: i.name, text: i.short, icon: i.icon })),
};
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { Analytics } from "@/components/analytics/analytics";
import { ConsultationPopup } from "@/components/forms/consultation-popup";
import { absoluteUrl, jsonLd } from "@/lib/utils";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getSettings();

  const org = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: settings.name,
    slogan: settings.tagline,
    description: settings.description,
    url: absoluteUrl("/"),
    ...(settings.logoUrl ? { logo: settings.logoUrl, image: settings.logoUrl } : {}),
    telephone: settings.phone,
    email: settings.email,
    address: settings.address
      ? { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "IN" }
      : { "@type": "PostalAddress", addressCountry: "IN" },
    sameAs: Object.values(settings.social).filter(Boolean),
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(org)} />
      <Header phone={settings.phone} logoUrl={settings.logoUrl} name={settings.name} menus={menus} />
      <main id="main">
        {children}
      </main>
      <Footer settings={settings} />
      <FloatingActions whatsapp={settings.whatsapp} message={settings.whatsappMessage} phone={settings.phone} />
      <Suspense fallback={null}>
        <ConsultationPopup />
      </Suspense>
      <Suspense fallback={null}>
        <Analytics
        ga4Id={process.env.NEXT_PUBLIC_GA4_ID || settings.analytics.ga4Id}
        gtmId={process.env.NEXT_PUBLIC_GTM_ID || settings.analytics.gtmId}
        metaPixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID || settings.analytics.metaPixelId}
        />
      </Suspense>
    </>
  );
}
