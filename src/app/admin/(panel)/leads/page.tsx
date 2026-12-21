import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import type { Lead } from "@/lib/types";
import { LeadsManager } from "@/components/admin/leads-manager";

export const metadata: Metadata = { title: "Leads" };

const PAGE_SIZE = 25;

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const sp = await searchParams;
  const one = (k: string) => (Array.isArray(sp[k]) ? sp[k]![0] : (sp[k] as string | undefined)) ?? "";
  const filters = {
    q: one("q"),
    status: one("status"),
    service: one("service"),
    industry: one("industry"),
    form: one("form"),
    page: Math.max(1, Number(one("page")) || 1),
    id: one("id"),
  };

  const { db } = await requireAdmin();
  let query = db.from("leads").select("*", { count: "exact" }).order("created_at", { ascending: false });
  if (filters.status) query = query.eq("status", filters.status);
  if (filters.form) query = query.eq("form_type", filters.form);
  if (filters.industry) query = query.eq("industry", filters.industry);
  if (filters.service) query = query.contains("services", [filters.service]);
  if (filters.q) {
    const q = filters.q.replace(/[%,()]/g, " ").trim();
    if (q) query = query.or(`name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,business_name.ilike.%${q}%,city.ilike.%${q}%`);
  }
  const from = (filters.page - 1) * PAGE_SIZE;
  const { data, count, error } = await query.range(from, from + PAGE_SIZE - 1);

  let selected: Lead | null = null;
  if (filters.id) {
    selected = ((data as Lead[]) ?? []).find((l) => l.id === filters.id) ?? null;
    if (!selected) {
      const { data: one } = await db.from("leads").select("*").eq("id", filters.id).maybeSingle();
      selected = (one as Lead) ?? null;
    }
  }

  return (
    <LeadsManager
      leads={(data as Lead[]) ?? []}
      total={count ?? 0}
      pageSize={PAGE_SIZE}
      filters={filters}
      selected={selected}
      error={error?.message}
    />
  );
}
