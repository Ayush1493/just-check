import "server-only";
import { Resend } from "resend";

type LeadEmail = {
  formType: "quick" | "detailed";
  fields: Record<string, string | string[] | undefined | null>;
  to: string;
  adminUrl?: string;
};

const labels: Record<string, string> = {
  name: "Full name",
  phone: "Mobile / WhatsApp",
  email: "Email",
  business_name: "Business name",
  website: "Website",
  city: "City / Location",
  service: "Service interested in",
  industry: "Industry",
  business_age: "Business age",
  primary_goal: "Primary goal",
  running_ads: "Running digital ads?",
  services: "Services required",
  budget: "Monthly budget (excl. ad spend)",
  outcomes: "Desired outcomes",
  details: "Requirements",
  timeline: "Start timeline",
  source_page: "Submitted from",
  utm: "Campaign (UTM)",
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Sends the new-lead notification. Never throws: lead storage must not fail because of email. */
export async function sendLeadNotification({ formType, fields, to, adminUrl }: LeadEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "Advolv Media Website <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.info("[lead-email] Skipped: RESEND_API_KEY or notification email not set.");
    return;
  }

  const rows = Object.entries(fields)
    .filter(([, v]) => v != null && v !== "" && !(Array.isArray(v) && v.length === 0))
    .map(([k, v]) => {
      const value = Array.isArray(v) ? v.join(", ") : String(v);
      return `<tr><td style="padding:8px 12px;background:#f6f3ff;font-weight:600;color:#2b0f5d;white-space:nowrap;vertical-align:top">${esc(labels[k] ?? k)}</td><td style="padding:8px 12px;color:#1a1530">${esc(value).replace(/\n/g, "<br>")}</td></tr>`;
    })
    .join("");

  const title = formType === "quick" ? "New quick inquiry" : "New detailed business inquiry";
  const html = `<div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:auto">
  <h2 style="color:#6526cf;margin:0 0 4px">${title}</h2>
  <p style="color:#5e5a72;margin:0 0 16px">Received ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
  <table style="border-collapse:collapse;width:100%;border:1px solid #ede8ff">${rows}</table>
  ${adminUrl ? `<p style="margin-top:20px"><a href="${adminUrl}" style="background:#7637eb;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Open in admin</a></p>` : ""}
</div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      subject: `${title}: ${fields.name ?? ""}${fields.business_name ? ` (${fields.business_name})` : ""}`,
      html,
      replyTo: typeof fields.email === "string" && fields.email ? fields.email : undefined,
    });
    if (error) console.error("[lead-email] Resend error:", error.message);
  } catch (err) {
    console.error("[lead-email] Failed:", err instanceof Error ? err.message : err);
  }
}
