import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import { mergeSettings, type SiteSettings } from "@/lib/site";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata: Metadata = { title: "Site Settings" };

export default async function SettingsPage() {
  const { db } = await requireAdmin();
  // Read fresh (uncached) so the form always shows the latest saved values.
  const { data } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  const settings = mergeSettings((data?.data as Partial<SiteSettings>) ?? null);

  return (
    <SettingsForm
      initial={settings}
      env={{
        resend: Boolean(process.env.RESEND_API_KEY),
        notifyEnv: process.env.LEAD_NOTIFY_EMAIL ?? "",
        ga4: process.env.NEXT_PUBLIC_GA4_ID ?? "",
        gtm: process.env.NEXT_PUBLIC_GTM_ID ?? "",
        pixel: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
      }}
    />
  );
}
