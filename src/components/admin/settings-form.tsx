"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Loader2, Plus, Trash2 } from "lucide-react";
import type { SiteSettings, Stat } from "@/lib/site";
import { saveSettings } from "@/app/admin/actions";
import { ImageUpload } from "./field-inputs";

type Env = { resend: boolean; notifyEnv: string; ga4: string; gtm: string; pixel: string };

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="card grid gap-6 p-6 lg:grid-cols-3">
      <div>
        <h2 className="font-bold">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">{children}</div>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
  full,
  help,
  type = "text",
  placeholder,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  full?: boolean;
  help?: string;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="label">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="input" placeholder={placeholder} disabled={disabled} />
      {help && <p className="mt-1 text-xs text-muted">{help}</p>}
    </div>
  );
}

export function SettingsForm({ initial, env }: { initial: SiteSettings; env: Env }) {
  const [s, setS] = useState<SiteSettings>(initial);
  const [pending, start] = useTransition();
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const set = <K extends keyof SiteSettings>(k: K, v: SiteSettings[K]) => setS((p) => ({ ...p, [k]: v }));
  const setSocial = (k: keyof SiteSettings["social"], v: string) => setS((p) => ({ ...p, social: { ...p.social, [k]: v } }));
  const setAnalytics = (k: keyof SiteSettings["analytics"], v: string) => setS((p) => ({ ...p, analytics: { ...p.analytics, [k]: v } }));
  const setStat = (i: number, k: keyof Stat, v: string) => setS((p) => ({ ...p, stats: p.stats.map((st, j) => (j === i ? { ...st, [k]: v } : st)) }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    start(async () => {
      const res = await saveSettings(s);
      setStatus(res.ok ? { ok: true, msg: "Settings saved. The website updates immediately." } : { ok: false, msg: res.error });
    });
  };

  return (
    <form onSubmit={submit} className="space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Site Settings</h1>
        <p className="mt-1 text-muted">Contact details, branding, stats and tracking used across the whole website.</p>
      </div>

      <Section title="Brand" description="Keep the existing Advolv Media logo unchanged: upload the original file here.">
        <div className="sm:col-span-2">
          <label className="label">Logo</label>
          <ImageUpload value={s.logoUrl} onChange={(v) => set("logoUrl", v)} folder="brand" />
          <p className="mt-1 text-xs text-muted">Until a logo is uploaded, a text wordmark is shown.</p>
        </div>
        <Input label="Agency name" value={s.name} onChange={(v) => set("name", v)} />
        <Input label="Tagline" value={s.tagline} onChange={(v) => set("tagline", v)} />
        <div className="sm:col-span-2">
          <label className="label">Short description (footer & SEO)</label>
          <textarea rows={3} value={s.description} onChange={(e) => set("description", e.target.value)} className="input" />
        </div>
      </Section>

      <Section title="Contact details" description="Shown in the header, footer, contact page, WhatsApp and call buttons.">
        <Input label="Phone (click-to-call)" value={s.phone} onChange={(v) => set("phone", v)} placeholder="+91 98XXX XXXXX" help="Include the country code." />
        <Input label="WhatsApp number" value={s.whatsapp} onChange={(v) => set("whatsapp", v)} placeholder="+91 98XXX XXXXX" help="Include the country code." />
        <Input label="WhatsApp prefilled message" value={s.whatsappMessage} onChange={(v) => set("whatsappMessage", v)} full />
        <Input label="Public email" type="email" value={s.email} onChange={(v) => set("email", v)} />
        <Input label="Business hours" value={s.businessHours} onChange={(v) => set("businessHours", v)} />
        <Input label="Business address" value={s.address} onChange={(v) => set("address", v)} full />
        <Input label="Google Maps link" value={s.mapUrl} onChange={(v) => set("mapUrl", v)} full placeholder="https://maps.google.com/…" />
      </Section>

      <Section title="Lead notifications" description="Where new inquiry emails are sent (via Resend).">
        <Input
          label="Notification email(s)"
          value={s.leadNotifyEmail}
          onChange={(v) => set("leadNotifyEmail", v)}
          full
          placeholder="sales@yourdomain.com, owner@yourdomain.com"
          help={env.notifyEnv ? `LEAD_NOTIFY_EMAIL is set in the environment (${env.notifyEnv}) and takes priority.` : "Separate multiple addresses with commas."}
        />
        <p className="flex items-center gap-2 text-sm sm:col-span-2">
          {env.resend ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Resend is configured.
            </>
          ) : (
            <span className="text-amber-700">RESEND_API_KEY is not set, so emails are skipped (leads are still saved).</span>
          )}
        </p>
      </Section>

      <Section title="Social profiles" description="Leave empty to hide an icon.">
        <Input label="Instagram" value={s.social.instagram} onChange={(v) => setSocial("instagram", v)} placeholder="https://instagram.com/…" />
        <Input label="Facebook" value={s.social.facebook} onChange={(v) => setSocial("facebook", v)} placeholder="https://facebook.com/…" />
        <Input label="LinkedIn" value={s.social.linkedin} onChange={(v) => setSocial("linkedin", v)} placeholder="https://linkedin.com/company/…" />
        <Input label="YouTube" value={s.social.youtube} onChange={(v) => setSocial("youtube", v)} placeholder="https://youtube.com/@…" />
      </Section>

      <Section title="Proof & stats" description="Only publish figures you can substantiate. The first stat is shown as years of experience.">
        <Input label="Clients worked with" value={s.clientsCount} onChange={(v) => set("clientsCount", v)} placeholder="100+" />
        <div className="space-y-2 sm:col-span-2">
          <label className="label">Performance stats</label>
          {s.stats.map((st, i) => (
            <div key={i} className="grid grid-cols-12 gap-2">
              <input value={st.value} onChange={(e) => setStat(i, "value", e.target.value)} placeholder="10M+" className="input col-span-3 py-2" />
              <input value={st.label} onChange={(e) => setStat(i, "label", e.target.value)} placeholder="Label" className="input col-span-4 py-2" />
              <input value={st.note ?? ""} onChange={(e) => setStat(i, "note", e.target.value)} placeholder="Note (optional)" className="input col-span-4 py-2" />
              <button type="button" onClick={() => set("stats", s.stats.filter((_, j) => j !== i))} className="col-span-1 flex items-center justify-center rounded-xl text-red-600 hover:bg-red-50" aria-label="Remove stat">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button type="button" onClick={() => set("stats", [...s.stats, { value: "", label: "" }])} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
            <Plus className="h-4 w-4" /> Add stat
          </button>
        </div>
      </Section>

      <Section title="Analytics & tracking" description="Scripts load only after visitors accept cookies. Environment variables override these values.">
        <Input label="GA4 Measurement ID" value={s.analytics.ga4Id} onChange={(v) => setAnalytics("ga4Id", v)} placeholder="G-XXXXXXXXXX" disabled={!!env.ga4} help={env.ga4 ? `Set via env: ${env.ga4}` : undefined} />
        <Input label="GTM Container ID" value={s.analytics.gtmId} onChange={(v) => setAnalytics("gtmId", v)} placeholder="GTM-XXXXXXX" disabled={!!env.gtm} help={env.gtm ? `Set via env: ${env.gtm}` : undefined} />
        <Input label="Meta Pixel ID" value={s.analytics.metaPixelId} onChange={(v) => setAnalytics("metaPixelId", v)} placeholder="123456789012345" disabled={!!env.pixel} help={env.pixel ? `Set via env: ${env.pixel}` : undefined} />
      </Section>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-brand-100 bg-white/95 backdrop-blur lg:pl-64">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <p className={status ? (status.ok ? "text-sm text-emerald-700" : "text-sm text-red-600") : "text-sm text-muted"}>
            {status?.msg ?? "Changes apply to the live website after saving."}
          </p>
          <button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60">
            {pending && <Loader2 className="h-4 w-4 animate-spin" />} Save settings
          </button>
        </div>
      </div>
    </form>
  );
}
