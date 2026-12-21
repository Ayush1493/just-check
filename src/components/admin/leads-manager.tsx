"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { ChevronLeft, ChevronRight, Download, Loader2, Mail, Phone, Search, Trash2, X } from "lucide-react";
import type { Lead, LeadStatus } from "@/lib/types";
import { serviceOptions } from "@/lib/content/services";
import { industryOptions } from "@/lib/content/industries";
import { deleteLead, updateLead } from "@/app/admin/actions";
import { StatusBadge } from "./status-badge";
import { WhatsAppIcon } from "../icons";
import { cn, whatsappLink } from "@/lib/utils";

const STATUSES: LeadStatus[] = ["new", "contacted", "qualified", "won", "lost", "spam"];

type Filters = { q: string; status: string; service: string; industry: string; form: string; page: number; id: string };

export function LeadsManager({
  leads,
  total,
  pageSize,
  filters,
  selected,
  error,
}: {
  leads: Lead[];
  total: number;
  pageSize: number;
  filters: Filters;
  selected: Lead | null;
  error?: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState(filters.q);
  const [navigating, startNav] = useTransition();

  const href = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    const sp = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v && !(k === "page" && v === 1)) sp.set(k, String(v));
    });
    const s = sp.toString();
    return `/admin/leads${s ? `?${s}` : ""}`;
  };
  const go = (patch: Partial<Filters>) => startNav(() => router.push(href(patch)));

  const pages = Math.max(1, Math.ceil(total / pageSize));
  const exportHref = `/admin/leads/export?${new URLSearchParams(
    Object.entries({ status: filters.status, form: filters.form, industry: filters.industry, service: filters.service }).filter(([, v]) => v),
  ).toString()}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Leads</h1>
          <p className="mt-1 text-muted">{total} matching submissions</p>
        </div>
        <a href={exportHref} className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">
          <Download className="h-4 w-4" /> Export CSV
        </a>
      </div>

      <div className="card flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            go({ q, page: 1, id: "" });
          }}
          className="relative flex-1"
        >
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, email, business, city…" className="input pl-10" />
        </form>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex">
          <FilterSelect value={filters.status} onChange={(v) => go({ status: v, page: 1 })} placeholder="All statuses" options={STATUSES} />
          <FilterSelect value={filters.form} onChange={(v) => go({ form: v, page: 1 })} placeholder="All forms" options={["quick", "detailed"]} />
          <FilterSelect value={filters.service} onChange={(v) => go({ service: v, page: 1 })} placeholder="All services" options={serviceOptions} />
          <FilterSelect value={filters.industry} onChange={(v) => go({ industry: v, page: 1 })} placeholder="All industries" options={industryOptions} />
        </div>
        {navigating && <Loader2 className="h-5 w-5 animate-spin text-brand-600" />}
      </div>

      {error && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-brand-100 bg-brand-50/60 text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Received</th>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Phone</th>
                <th className="px-5 py-3 font-semibold">Service(s)</th>
                <th className="px-5 py-3 font-semibold">Industry</th>
                <th className="px-5 py-3 font-semibold">Form</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-50">
              {leads.map((l) => (
                <tr
                  key={l.id}
                  onClick={() => go({ id: l.id })}
                  className={cn("cursor-pointer transition hover:bg-brand-50/60", selected?.id === l.id && "bg-brand-50")}
                >
                  <td className="whitespace-nowrap px-5 py-3.5 text-muted">
                    {new Date(l.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="font-semibold">{l.name}</span>
                    {l.business_name && <span className="block text-xs text-muted">{l.business_name}</span>}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">{l.phone}</td>
                  <td className="max-w-56 truncate px-5 py-3.5">{(l.services ?? []).join(", ")}</td>
                  <td className="px-5 py-3.5">{l.industry}</td>
                  <td className="px-5 py-3.5 capitalize text-muted">{l.form_type}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={l.status} />
                  </td>
                </tr>
              ))}
              {!leads.length && (
                <tr>
                  <td colSpan={7} className="px-5 py-14 text-center text-muted">
                    No leads match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-brand-100 px-5 py-3 text-sm">
            <span className="text-muted">
              Page {filters.page} of {pages}
            </span>
            <div className="flex gap-2">
              <Link
                aria-disabled={filters.page <= 1}
                href={href({ page: filters.page - 1, id: "" })}
                className={cn("flex items-center gap-1 rounded-full border border-brand-200 px-3 py-1.5", filters.page <= 1 && "pointer-events-none opacity-40")}
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </Link>
              <Link
                aria-disabled={filters.page >= pages}
                href={href({ page: filters.page + 1, id: "" })}
                className={cn("flex items-center gap-1 rounded-full border border-brand-200 px-3 py-1.5", filters.page >= pages && "pointer-events-none opacity-40")}
              >
                Next <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {selected && <LeadDetail key={selected.id} lead={selected} onClose={() => go({ id: "" })} />}
    </div>
  );
}

function FilterSelect({ value, onChange, placeholder, options }: { value: string; onChange: (v: string) => void; placeholder: string; options: string[] }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="input py-2.5 capitalize lg:w-44">
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function LeadDetail({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const router = useRouter();
  const [status, setStatus] = useState(lead.status);
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saving, startSave] = useTransition();
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const save = (patch: { status?: string; notes?: string }) =>
    startSave(async () => {
      const res = await updateLead(lead.id, patch);
      setMsg(res.ok ? "Saved" : res.error);
      if (res.ok) router.refresh();
      setTimeout(() => setMsg(""), 2000);
    });

  const remove = () => {
    if (!window.confirm(`Delete the lead from ${lead.name}? This can't be undone.`)) return;
    startSave(async () => {
      const res = await deleteLead(lead.id);
      if (res.ok) onClose();
      else setMsg(res.error);
    });
  };

  const rows: [string, string | null | undefined][] = [
    ["Email", lead.email],
    ["Business", lead.business_name],
    ["Website", lead.website],
    ["City", lead.city],
    ["Industry", lead.industry],
    ["Business age", lead.business_age],
    ["Primary goal", lead.primary_goal],
    ["Running ads?", lead.running_ads],
    ["Services", (lead.services ?? []).join(", ")],
    ["Budget", lead.budget],
    ["Outcomes", (lead.outcomes ?? []).join(", ")],
    ["Timeline", lead.timeline],
    ["Requirements", lead.details],
    ["Source page", lead.source_page],
    ["Referrer", lead.referrer],
    ["UTM", lead.utm ? Object.entries(lead.utm).map(([k, v]) => `${k}=${v}`).join(", ") : null],
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/30 backdrop-blur-sm" onClick={onClose}>
      <aside
        role="dialog"
        aria-label={`Lead from ${lead.name}`}
        onClick={(e) => e.stopPropagation()}
        className="h-full w-full max-w-lg animate-fade-up overflow-y-auto bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-brand-100 bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold">{lead.name}</h2>
            <p className="text-sm text-muted">
              {lead.form_type === "quick" ? "Quick inquiry" : "Detailed inquiry"} ·{" "}
              {new Date(lead.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
            </p>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-brand-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap gap-2">
            <a href={`tel:+${lead.phone.length === 10 ? `91${lead.phone}` : lead.phone}`} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
              <Phone className="h-4 w-4" /> {lead.phone}
            </a>
            <a
              href={whatsappLink(lead.phone.length === 10 ? `91${lead.phone}` : lead.phone, `Hi ${lead.name}, this is Advolv Media regarding your inquiry.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
            {lead.email && (
              <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-2 rounded-full border border-brand-200 px-4 py-2 text-sm font-semibold text-brand-700">
                <Mail className="h-4 w-4" /> Email
              </a>
            )}
          </div>

          <div>
            <label className="label">Status</label>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  disabled={saving}
                  onClick={() => {
                    setStatus(s);
                    save({ status: s });
                  }}
                  className={cn("rounded-full transition", status === s ? "ring-2 ring-brand-500 ring-offset-2" : "opacity-60 hover:opacity-100")}
                >
                  <StatusBadge status={s} />
                </button>
              ))}
            </div>
          </div>

          <dl className="divide-y divide-brand-50 rounded-2xl border border-brand-100">
            {rows
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-3 px-4 py-3 text-sm">
                  <dt className="font-medium text-muted">{k}</dt>
                  <dd className="col-span-2 whitespace-pre-wrap break-words">{v}</dd>
                </div>
              ))}
          </dl>

          <div>
            <label htmlFor="lead-notes" className="label">
              Internal notes
            </label>
            <textarea id="lead-notes" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} className="input" placeholder="Call outcome, follow-up date…" />
            <div className="mt-3 flex items-center justify-between">
              <button
                onClick={() => save({ notes })}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save notes
              </button>
              {msg && <span className="text-sm text-muted">{msg}</span>}
            </div>
          </div>

          <button onClick={remove} className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:underline">
            <Trash2 className="h-4 w-4" /> Delete lead
          </button>
        </div>
      </aside>
    </div>
  );
}
