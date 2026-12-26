"use client";

import { useEffect } from "react";
import { trackLead } from "@/components/analytics/track";

/**
 * Fires the lead conversion once, and only after a real form submission
 * (the form sets a sessionStorage flag before redirecting here).
 * Waits briefly so consented tracking scripts have time to load.
 */
export function LeadConversion() {
  useEffect(() => {
    let raw: string | null = null;
    try {
      raw = sessionStorage.getItem("advolv_lead");
    } catch {
      return;
    }
    if (!raw) return;
    let data: { type?: string; form?: string; service?: string; industry?: string } = {};
    try {
      data = JSON.parse(raw);
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => {
      // Remove the flag only when the event actually fires (safe under Strict Mode re-runs).
      sessionStorage.removeItem("advolv_lead");
      trackLead({ form_name: data.form, form_type: data.type, service: data.service, industry: data.industry });
      // A visitor who has enquired should not see the consultation popup again.
      try {
        localStorage.setItem("advolv_popup", "done");
      } catch {
        /* ignore */
      }
    }, 800);
    return () => clearTimeout(t);
  }, []);
  return null;
}
