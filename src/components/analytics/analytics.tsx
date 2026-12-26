"use client";

import Script from "next/script";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Cookie } from "lucide-react";
import { captureUtm } from "./track";

const CONSENT_KEY = "advolv_consent";
const CONSENT_EVENT = "advolv-consent";
type Consent = "granted" | "denied" | null;

function readConsent(): Consent {
  try {
    return (localStorage.getItem(CONSENT_KEY) as Consent) ?? null;
  } catch {
    return null;
  }
}
function subscribeConsent(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

type Ids = { ga4Id: string; gtmId: string; metaPixelId: string };

/**
 * Consent banner + GA4 / GTM / Meta Pixel loader.
 * Tracking scripts load only after the visitor accepts.
 */
export function Analytics({ ga4Id, gtmId, metaPixelId }: Ids) {
  // "pending" on the server / first render, so the banner never flashes for returning visitors.
  const consent = useSyncExternalStore<Consent | "pending">(subscribeConsent, readConsent, () => "pending");
  const ready = consent !== "pending";
  const pathname = usePathname();
  const hasTracking = Boolean(ga4Id || gtmId || metaPixelId);

  useEffect(() => {
    captureUtm();
  }, []);

  // The pixel snippet tracks the first PageView itself; this covers later in-app navigations
  // (GA4 tracks history changes on its own).
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    if (consent !== "granted") return;
    if (lastPath.current !== null && lastPath.current !== pathname) window.fbq?.("track", "PageView");
    lastPath.current = pathname;
  }, [pathname, consent]);

  const decide = (value: "granted" | "denied") => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  const granted = consent === "granted";
  const hideBanner = !ready || consent !== null || !hasTracking || pathname.startsWith("/admin");

  return (
    <>
      {granted && gtmId && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
        </Script>
      )}
      {granted && ga4Id && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(ga4Id)});`}
          </Script>
        </>
      )}
      {granted && metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(metaPixelId)});fbq('track','PageView');`}
        </Script>
      )}

      {!hideBanner && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl animate-fade-up rounded-2xl border border-brand-100 bg-white p-5 shadow-lift sm:bottom-6 sm:left-6 sm:right-auto"
        >
          <div className="flex gap-3">
            <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <div>
              <p className="text-sm text-ink">
                We use cookies for analytics and to measure our advertising. You can accept or decline non-essential cookies.{" "}
                <Link href="/privacy-policy" className="font-medium text-brand-700 underline underline-offset-2">
                  Privacy Policy
                </Link>
              </p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => decide("granted")} className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
                  Accept
                </button>
                <button onClick={() => decide("denied")} className="rounded-full border border-brand-200 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50">
                  Decline
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
