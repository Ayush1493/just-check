"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { authClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin/auth";
import { collections, type CollectionKey, type FieldDef } from "@/lib/admin/collections";
import { mergeSettings, type SiteSettings } from "@/lib/site";
import { TAGS } from "@/lib/data";
import { slugify } from "@/lib/utils";
import type { LeadStatus } from "@/lib/types";

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

/* ------------------------------------------------------------------ */
/* Auth                                                                */
/* ------------------------------------------------------------------ */

export async function login(_prev: { error?: string } | undefined, formData: FormData): Promise<{ error?: string }> {
  const db = await authClient();
  if (!db) return { error: "Supabase is not configured. Add the keys to .env.local first." };
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) return { error: "Invalid email or password." };

  const { data: isAdmin } = await db.rpc("is_admin");
  if (!isAdmin) {
    await db.auth.signOut();
    return { error: "This account doesn't have admin access." };
  }
  redirect("/admin");
}

export async function logout() {
  const db = await authClient();
  await db?.auth.signOut();
  redirect("/admin/login");
}

/* ------------------------------------------------------------------ */
/* Content collections                                                 */
/* ------------------------------------------------------------------ */

function coerce(field: FieldDef, raw: unknown): unknown {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim());
  switch (field.type) {
    case "boolean":
      return Boolean(raw);
    case "number": {
      const n = Number(raw);
      return Number.isFinite(n) ? Math.round(n) : 0;
    }
    case "tags":
      if (Array.isArray(raw)) return raw.map(str).filter(Boolean);
      return str(raw)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    case "images":
      return Array.isArray(raw) ? raw.map(str).filter(Boolean) : [];
    case "metrics":
      return Array.isArray(raw)
        ? raw
            .map((m) => ({ label: str((m as { label?: unknown })?.label), value: str((m as { value?: unknown })?.value) }))
            .filter((m) => m.label && m.value)
        : [];
    case "slug":
      return slugify(str(raw));
    case "url": {
      const v = str(raw);
      if (!v) return null;
      return /^https?:\/\//i.test(v) ? v : `https://${v}`;
    }
    case "select":
      return field.options?.includes(str(raw)) ? str(raw) : str(raw) || null;
    default: {
      const v = str(raw);
      return v === "" ? null : v;
    }
  }
}

export async function saveItem(key: CollectionKey, id: string | null, values: Record<string, unknown>): Promise<ActionResult> {
  const { db } = await requireAdmin();
  const col = collections[key];
  if (!col) return { ok: false, error: "Unknown collection." };

  const row: Record<string, unknown> = {};
  for (const f of col.fields) {
    row[f.name] = coerce(f, values[f.name]);
    if (f.required && (row[f.name] == null || row[f.name] === "" || (Array.isArray(row[f.name]) && !(row[f.name] as unknown[]).length))) {
      return { ok: false, error: `${f.label} is required.` };
    }
  }

  if (col.slugFrom && !row.slug) row.slug = slugify(String(row[col.slugFrom] ?? ""));
  if ("slug" in row && !row.slug) return { ok: false, error: "A URL slug is required." };

  if (col.key === "posts" && row.published) {
    if (id) {
      const { data: existing } = await db.from(col.table).select("published_at").eq("id", id).maybeSingle();
      row.published_at = existing?.published_at ?? new Date().toISOString();
    } else {
      row.published_at = new Date().toISOString();
    }
  }

  const query = id
    ? db.from(col.table).update(row).eq("id", id).select("id").single()
    : db.from(col.table).insert(row).select("id").single();
  const { data, error } = await query;
  if (error) {
    if (error.code === "23505") return { ok: false, error: "That URL slug is already used. Choose a different one." };
    return { ok: false, error: error.message };
  }
  updateTag(col.tag);
  return { ok: true, id: data.id };
}

export async function deleteItem(key: CollectionKey, id: string): Promise<ActionResult> {
  const { db } = await requireAdmin();
  const col = collections[key];
  if (!col) return { ok: false, error: "Unknown collection." };
  const { error } = await db.from(col.table).delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  updateTag(col.tag);
  return { ok: true };
}

export async function togglePublished(key: CollectionKey, id: string, published: boolean): Promise<ActionResult> {
  const { db } = await requireAdmin();
  const col = collections[key];
  const patch: Record<string, unknown> = { published };
  if (col.key === "posts" && published) {
    const { data } = await db.from(col.table).select("published_at").eq("id", id).maybeSingle();
    if (!data?.published_at) patch.published_at = new Date().toISOString();
  }
  const { error } = await db.from(col.table).update(patch).eq("id", id);
  if (error) return { ok: false, error: error.message };
  updateTag(col.tag);
  return { ok: true };
}

/* ------------------------------------------------------------------ */
/* Image uploads → Supabase Storage "media" bucket                    */
/* ------------------------------------------------------------------ */

const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml"];

export async function uploadImage(formData: FormData): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  const { db } = await requireAdmin();
  const file = formData.get("file");
  const folder = slugify(String(formData.get("folder") ?? "uploads")) || "uploads";
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "No file selected." };
  if (!ALLOWED.includes(file.type)) return { ok: false, error: "Use a PNG, JPG, WebP, GIF or SVG image." };
  if (file.size > 5 * 1024 * 1024) return { ok: false, error: "Images must be under 5 MB." };

  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "png";
  const base = slugify(file.name.replace(/\.[^.]+$/, "")).slice(0, 50) || "image";
  const path = `${folder}/${Date.now().toString(36)}-${base}.${ext}`;

  const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type, upsert: false });
  if (error) return { ok: false, error: error.message };
  const { data } = db.storage.from("media").getPublicUrl(path);
  return { ok: true, url: data.publicUrl };
}

/* ------------------------------------------------------------------ */
/* Leads                                                               */
/* ------------------------------------------------------------------ */

const STATUSES: LeadStatus[] = ["new", "contacted", "qualified", "won", "lost", "spam"];

export async function updateLead(id: string, patch: { status?: string; notes?: string }): Promise<ActionResult> {
  const { db } = await requireAdmin();
  const row: Record<string, unknown> = {};
  if (patch.status !== undefined) {
    if (!STATUSES.includes(patch.status as LeadStatus)) return { ok: false, error: "Invalid status." };
    row.status = patch.status;
  }
  if (patch.notes !== undefined) row.notes = patch.notes.slice(0, 5000);
  const { error } = await db.from("leads").update(row).eq("id", id);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function deleteLead(id: string): Promise<ActionResult> {
  const { db } = await requireAdmin();
  const { error } = await db.from("leads").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

/* ------------------------------------------------------------------ */
/* Site settings                                                       */
/* ------------------------------------------------------------------ */

export async function saveSettings(values: SiteSettings): Promise<ActionResult> {
  const { db } = await requireAdmin();
  const s = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const clean: SiteSettings = mergeSettings({
    name: s(values.name, 80),
    tagline: s(values.tagline, 120),
    description: s(values.description, 400),
    logoUrl: s(values.logoUrl),
    phone: s(values.phone, 30),
    whatsapp: s(values.whatsapp, 30),
    whatsappMessage: s(values.whatsappMessage, 300),
    email: s(values.email, 120),
    leadNotifyEmail: s(values.leadNotifyEmail, 300),
    address: s(values.address, 300),
    mapUrl: s(values.mapUrl),
    businessHours: s(values.businessHours, 120),
    clientsCount: s(values.clientsCount, 20),
    social: {
      instagram: s(values.social?.instagram),
      facebook: s(values.social?.facebook),
      linkedin: s(values.social?.linkedin),
      youtube: s(values.social?.youtube),
    },
    analytics: {
      ga4Id: s(values.analytics?.ga4Id, 40),
      gtmId: s(values.analytics?.gtmId, 40),
      metaPixelId: s(values.analytics?.metaPixelId, 40),
    },
    stats: Array.isArray(values.stats)
      ? values.stats
          .map((st) => ({ value: s(st.value, 20), label: s(st.label, 60), note: s(st.note, 80) || undefined }))
          .filter((st) => st.value && st.label)
          .slice(0, 8)
      : [],
  });

  const { error } = await db.from("site_settings").upsert({ id: 1, data: clean });
  if (error) return { ok: false, error: error.message };
  updateTag(TAGS.settings);
  return { ok: true };
}
