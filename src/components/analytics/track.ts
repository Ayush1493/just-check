"use client";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/** Push an event to GTM/GA4/Meta Pixel if they were loaded (consent given). */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...params });
  window.gtag?.("event", event, params);
}

/** Custom Meta Pixel event fired for every enquiry, from any form (popup, quick or detailed). */
export const CONSULTATION_EVENT = "Book-Consultation";

/**
 * Lead conversion, fired once per successful enquiry:
 * GA4 `generate_lead`, Meta Pixel standard `Lead` (for ad optimisation) and
 * custom `Book-Consultation` (for custom audiences and custom conversions).
 */
export function trackLead(params: Params = {}) {
  if (typeof window === "undefined") return;
  const p = { content_name: CONSULTATION_EVENT, ...params };
  window.dataLayer?.push({ event: "generate_lead", ...p });
  window.gtag?.("event", "generate_lead", p);
  window.fbq?.("track", "Lead", p);
  window.fbq?.("trackCustom", CONSULTATION_EVENT, p);
}

const UTM_KEY = "advolv_utm";
const UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];

/** Capture UTM params from the landing URL (first touch, per session). */
export function captureUtm() {
  try {
    const sp = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of UTM_FIELDS) {
      const v = sp.get(k);
      if (v) found[k] = v.slice(0, 200);
    }
    if (Object.keys(found).length && !sessionStorage.getItem(UTM_KEY)) {
      sessionStorage.setItem(UTM_KEY, JSON.stringify(found));
    }
    if (!sessionStorage.getItem("advolv_ref") && document.referrer && !document.referrer.includes(window.location.host)) {
      sessionStorage.setItem("advolv_ref", document.referrer.slice(0, 500));
    }
  } catch {
    /* storage unavailable */
  }
}

export function getLeadMeta(startedAt: number) {
  let utm: Record<string, string> = {};
  let referrer = "";
  try {
    utm = JSON.parse(sessionStorage.getItem(UTM_KEY) ?? "{}");
    referrer = sessionStorage.getItem("advolv_ref") ?? "";
  } catch {
    /* ignore */
  }
  return {
    source_page: window.location.pathname,
    referrer,
    utm,
    started_at: startedAt,
  };
}
