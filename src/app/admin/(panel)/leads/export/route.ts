import type { NextRequest } from "next/server";
import { authClient } from "@/lib/supabase/server";

const COLUMNS = [
  "created_at",
  "status",
  "form_type",
  "name",
  "phone",
  "email",
  "business_name",
  "website",
  "city",
  "industry",
  "business_age",
  "primary_goal",
  "running_ads",
  "services",
  "budget",
  "outcomes",
  "details",
  "timeline",
  "source_page",
  "referrer",
  "utm",
  "notes",
] as const;

function cell(v: unknown) {
  let s = v == null ? "" : Array.isArray(v) ? v.join("; ") : typeof v === "object" ? JSON.stringify(v) : String(v);
  // Guard against CSV/spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

/** CSV export of leads (respects the status/form filters). Admins only. */
export async function GET(request: NextRequest) {
  const db = await authClient();
  if (!db) return new Response("Supabase not configured", { status: 503 });
  const { data: auth } = await db.auth.getClaims();
  if (!auth?.claims?.sub) return new Response("Unauthorized", { status: 401 });
  const { data: isAdmin } = await db.rpc("is_admin");
  if (!isAdmin) return new Response("Forbidden", { status: 403 });

  const sp = request.nextUrl.searchParams;
  let q = db.from("leads").select(COLUMNS.join(",")).order("created_at", { ascending: false }).limit(10000);
  if (sp.get("status")) q = q.eq("status", sp.get("status")!);
  if (sp.get("form")) q = q.eq("form_type", sp.get("form")!);
  if (sp.get("industry")) q = q.eq("industry", sp.get("industry")!);
  if (sp.get("service")) q = q.contains("services", [sp.get("service")!]);

  const { data, error } = await q;
  if (error) return new Response(error.message, { status: 500 });

  const rows = (data as unknown as Record<string, unknown>[]) ?? [];
  const csv = [COLUMNS.join(","), ...rows.map((r) => COLUMNS.map((c) => cell(r[c])).join(","))].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);

  return new Response("\uFEFF" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="advolv-leads-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
