import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "./supabase/public";
import { mergeSettings, type SiteSettings } from "./site";
import type { CaseStudy, ClientLogo, FaqRow, Post, Testimonial } from "./types";
import type { Faq } from "./content/services";

/**
 * Public, cached content loaders. They use the cookie-less anon client so
 * results can be prerendered. Admin mutations call updateTag(<tag>).
 * Without Supabase configured they return defaults / empty lists.
 */

export const TAGS = {
  settings: "settings",
  posts: "posts",
  caseStudies: "case-studies",
  testimonials: "testimonials",
  logos: "client-logos",
  faqs: "faqs",
} as const;

function warn(scope: string, error: unknown) {
  console.error(`[data] ${scope}:`, error instanceof Error ? error.message : error);
}

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.settings);
  const db = publicClient();
  if (!db) return mergeSettings(null);
  const { data, error } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  if (error) warn("settings", error);
  return mergeSettings((data?.data as Partial<SiteSettings>) ?? null);
}

export async function getPosts(limit?: number): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.posts);
  const db = publicClient();
  if (!db) return [];
  let q = db.from("posts").select("*").eq("published", true).order("published_at", { ascending: false });
  if (limit) q = q.limit(limit);
  const { data, error } = await q;
  if (error) warn("posts", error);
  return (data as Post[]) ?? [];
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.posts);
  const db = publicClient();
  if (!db) return null;
  const { data, error } = await db.from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (error) warn("post", error);
  return (data as Post) ?? null;
}

export async function getCaseStudies(opts: { featured?: boolean; industry?: string; limit?: number } = {}): Promise<CaseStudy[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.caseStudies);
  const db = publicClient();
  if (!db) return [];
  let q = db
    .from("case_studies")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (opts.featured) q = q.eq("featured", true);
  if (opts.industry) q = q.eq("industry", opts.industry);
  if (opts.limit) q = q.limit(opts.limit);
  const { data, error } = await q;
  if (error) warn("case studies", error);
  return (data as CaseStudy[]) ?? [];
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.caseStudies);
  const db = publicClient();
  if (!db) return null;
  const { data, error } = await db.from("case_studies").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (error) warn("case study", error);
  return (data as CaseStudy) ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.testimonials);
  const db = publicClient();
  if (!db) return [];
  const { data, error } = await db.from("testimonials").select("*").eq("published", true).order("sort_order");
  if (error) warn("testimonials", error);
  return (data as Testimonial[]) ?? [];
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.logos);
  const db = publicClient();
  if (!db) return [];
  const { data, error } = await db.from("client_logos").select("*").eq("published", true).order("sort_order");
  if (error) warn("client logos", error);
  return (data as ClientLogo[]) ?? [];
}

/**
 * FAQs for a page key such as "home", "service:meta-advertising" or
 * "industry:solar". Admin-managed FAQs replace the built-in defaults.
 */
export async function getFaqs(page: string, fallback: Faq[]): Promise<Faq[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.faqs);
  const db = publicClient();
  if (!db) return fallback;
  const { data, error } = await db.from("faqs").select("*").eq("page", page).eq("published", true).order("sort_order");
  if (error) warn("faqs", error);
  const rows = (data as FaqRow[]) ?? [];
  return rows.length ? rows.map((r) => ({ question: r.question, answer: r.answer })) : fallback;
}
