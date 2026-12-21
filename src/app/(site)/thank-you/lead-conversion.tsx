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
    let data: { type?: string; service?: string } = {};
    try {
      data = JSON.parse(raw);
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => {
      // Remove the flag only when the event actually fires (safe under Strict Mode re-runs).
      sessionStorage.removeItem("advolv_lead");
      trackLead({ form_type: data.type, service: data.service });
    }, 800);
    return () => clearTimeout(t);
  }, []);
  return null;
}
