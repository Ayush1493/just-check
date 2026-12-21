"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { createHash } from "node:crypto";
import {
  detailedLeadSchema,
  fieldErrorsOf,
  metaSchema,
  quickLeadSchema,
  type LeadActionResult,
} from "@/lib/leads/schema";
import { rateLimit } from "@/lib/leads/rate-limit";
import { sendLeadNotification } from "@/lib/leads/email";
import { serviceClient } from "@/lib/supabase/public";
import { getSettings } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

const MIN_FILL_MS = 2500;

async function requestFingerprint() {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  return {
    ipHash: createHash("sha256").update(`${ip}:${process.env.LEAD_HASH_SALT ?? "advolv"}`).digest("hex").slice(0, 32),
    userAgent: (h.get("user-agent") ?? "").slice(0, 300),
  };
}

async function processLead(
  formType: "quick" | "detailed",
  fields: Record<string, unknown>,
  rawMeta: unknown,
): Promise<LeadActionResult> {
  const metaParsed = metaSchema.safeParse(rawMeta ?? {});
  const meta = metaParsed.success ? metaParsed.data : {};

  // Spam checks: honeypot filled or form submitted inhumanly fast → pretend success.
  if (meta.hp) return { ok: true };
  if (meta.started_at && Date.now() - meta.started_at < MIN_FILL_MS) return { ok: true };

  const { ipHash, userAgent } = await requestFingerprint();
  if (!rateLimit(ipHash)) {
    return { ok: false, error: "Too many submissions. Please try again in a few minutes, or contact us on WhatsApp." };
  }

  const phoneDigits = String(fields.phone ?? "").replace(/\D/g, "");
  const row = {
    form_type: formType,
    name: fields.name,
    phone: phoneDigits,
    email: fields.email || null,
    business_name: fields.business_name || null,
    website: fields.website || null,
    city: fields.city || null,
    industry: fields.industry || null,
    business_age: fields.business_age || null,
    primary_goal: fields.primary_goal || null,
    running_ads: fields.running_ads || null,
    services: formType === "quick" ? [fields.service] : fields.services,
    budget: fields.budget || null,
    outcomes: fields.outcomes ?? null,
    details: fields.details || null,
    timeline: fields.timeline || null,
    source_page: meta.source_page ?? null,
    referrer: meta.referrer ?? null,
    utm: meta.utm && Object.keys(meta.utm).length ? meta.utm : null,
    ip_hash: ipHash,
    user_agent: userAgent,
  };

  const db = serviceClient();
  let leadId: string | null = null;

  if (db) {
    // Duplicate guard: same phone + form within 2 minutes → treat as success.
    const since = new Date(Date.now() - 2 * 60 * 1000).toISOString();
    const { data: dupe } = await db
      .from("leads")
      .select("id")
      .eq("phone", phoneDigits)
      .eq("form_type", formType)
      .gte("created_at", since)
      .limit(1);
    if (dupe && dupe.length) return { ok: true };

    const { data, error } = await db.from("leads").insert(row).select("id").single();
    if (error) {
      console.error("[lead] insert failed:", error.message);
      return { ok: false, error: "Something went wrong while sending your inquiry. Please try again or contact us on WhatsApp." };
    }
    leadId = data.id;
  } else {
    console.info("[lead] Supabase not configured. Lead received (not stored):", { ...row, ip_hash: undefined });
  }

  // Email after the response is sent, so the visitor isn't kept waiting.
  const settings = await getSettings();
  const to = process.env.LEAD_NOTIFY_EMAIL || settings.leadNotifyEmail || "";
  after(() =>
    sendLeadNotification({
      formType,
      to,
      adminUrl: leadId ? absoluteUrl(`/admin/leads?id=${leadId}`) : undefined,
      fields: {
        name: row.name as string,
        phone: String(fields.phone ?? ""),
        email: row.email as string | null,
        business_name: row.business_name as string | null,
        website: row.website as string | null,
        city: row.city as string | null,
        service: formType === "quick" ? (fields.service as string) : undefined,
        industry: row.industry as string | null,
        business_age: row.business_age as string | null,
        primary_goal: row.primary_goal as string | null,
        running_ads: row.running_ads as string | null,
        services: formType === "detailed" ? (row.services as string[]) : undefined,
        budget: row.budget as string | null,
        outcomes: row.outcomes as string[] | null,
        details: row.details as string | null,
        timeline: row.timeline as string | null,
        source_page: row.source_page,
        utm: row.utm ? Object.entries(row.utm).map(([k, v]) => `${k}=${v}`).join(", ") : null,
      },
    }),
  );

  return { ok: true };
}

export async function submitQuickLead(input: unknown, meta: unknown): Promise<LeadActionResult> {
  const parsed = quickLeadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors: fieldErrorsOf(parsed.error) };
  }
  return processLead("quick", parsed.data, meta);
}

export async function submitDetailedLead(input: unknown, meta: unknown): Promise<LeadActionResult> {
  const parsed = detailedLeadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors: fieldErrorsOf(parsed.error) };
  }
  return processLead("detailed", parsed.data, meta);
}
