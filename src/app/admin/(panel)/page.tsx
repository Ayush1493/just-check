import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleDashed, Inbox, Sparkles, TrendingUp, Trophy } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { getSettings } from "@/lib/data";
import { defaultSettings } from "@/lib/site";
import type { Lead } from "@/lib/types";
import { StatusBadge } from "@/components/admin/status-badge";
import { connection } from "next/server";

export const metadata: Metadata = { title: "Dashboard" };

function daysAgo(days: number) {
  return new Date(Date.now() - days * 864e5).toISOString();
}

export default async function DashboardPage() {
  await connection();
  const { db } = await requireAdmin();
  const weekAgo = daysAgo(7);
  const monthAgo = daysAgo(30);

  const count = async (build: (q: ReturnType<typeof base>) => ReturnType<typeof base>) => {
    const { count } = await build(base());
    return count ?? 0;
  };
  const base = () => db.from("leads").select("id", { count: "exact", head: true });

  const [total, newLeads, week, month, won, recentRes, posts, cases, settings] = await Promise.all([
    count((q) => q),
    count((q) => q.eq("status", "new")),
    count((q) => q.gte("created_at", weekAgo)),
    count((q) => q.gte("created_at", monthAgo)),
    count((q) => q.eq("status", "won")),
    db.from("leads").select("*").order("created_at", { ascending: false }).limit(6),
    db.from("posts").select("id", { count: "exact", head: true }),
    db.from("case_studies").select("id", { count: "exact", head: true }),
    getSettings(),
  ]);
  const recent = (recentRes.data as Lead[]) ?? [];

  const cards = [
    { label: "New (uncontacted)", value: newLeads, Icon: Sparkles, href: "/admin/leads?status=new" },
    { label: "Last 7 days", value: week, Icon: TrendingUp, href: "/admin/leads" },
    { label: "Last 30 days", value: month, Icon: Inbox, href: "/admin/leads" },
    { label: "Won", value: won, Icon: Trophy, href: "/admin/leads?status=won" },
  ];

  const checklist = [
    { done: settings.phone !== defaultSettings.phone, label: "Official phone & WhatsApp number", href: "/admin/settings" },
    { done: settings.email !== defaultSettings.email, label: "Official email address", href: "/admin/settings" },
    { done: settings.address !== defaultSettings.address, label: "Business address", href: "/admin/settings" },
    { done: Boolean(settings.logoUrl), label: "Upload the original logo", href: "/admin/settings" },
    { done: Object.values(settings.social).some(Boolean), label: "Social media links", href: "/admin/settings" },
    { done: Boolean(process.env.RESEND_API_KEY), label: "Lead email notifications (RESEND_API_KEY)", href: "/admin/settings" },
    { done: Boolean(process.env.NEXT_PUBLIC_GA4_ID || settings.analytics.ga4Id), label: "Google Analytics 4", href: "/admin/settings" },
    { done: Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID || settings.analytics.metaPixelId), label: "Meta Pixel", href: "/admin/settings" },
    { done: (cases.count ?? 0) > 0, label: "Add a verified case study", href: "/admin/case-studies" },
    { done: (posts.count ?? 0) > 0, label: "Publish a first blog post", href: "/admin/posts" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-muted">{total} total leads captured.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, Icon, href }) => (
          <Link key={label} href={href} className="card flex items-center gap-4 p-5 transition hover:shadow-lift">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <Icon className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-display text-3xl font-bold">{value}</span>
              <span className="text-sm text-muted">{label}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="card overflow-hidden xl:col-span-2">
          <div className="flex items-center justify-between border-b border-brand-100 px-6 py-4">
            <h2 className="font-bold">Recent leads</h2>
            <Link href="/admin/leads" className="flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {recent.length ? (
            <ul className="divide-y divide-brand-50">
              {recent.map((l) => (
                <li key={l.id}>
                  <Link href={`/admin/leads?id=${l.id}`} className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-brand-50/50">
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">
                        {l.name} {l.business_name && <span className="font-normal text-muted">· {l.business_name}</span>}
                      </span>
                      <span className="block truncate text-sm text-muted">
                        {(l.services ?? []).join(", ")} · {l.industry} · {new Date(l.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                      </span>
                    </span>
                    <StatusBadge status={l.status} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-6 py-10 text-center text-muted">No leads yet. Submissions from the website forms will appear here.</p>
          )}
        </div>

        <div className="card p-6">
          <h2 className="font-bold">Launch checklist</h2>
          <ul className="mt-4 space-y-3">
            {checklist.map((c) => (
              <li key={c.label}>
                <Link href={c.href} className="flex items-start gap-3 text-sm hover:text-brand-700">
                  {c.done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <CircleDashed className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  )}
                  <span className={c.done ? "text-muted line-through" : ""}>{c.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
