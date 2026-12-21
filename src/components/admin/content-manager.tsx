"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { ExternalLink, Loader2, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import type { Collection, FieldDef } from "@/lib/admin/collections";
import { deleteItem, saveItem, togglePublished } from "@/app/admin/actions";
import { ImageUpload, ImagesInput, MarkdownInput, MetricsInput, Toggle } from "./field-inputs";
import { cn } from "@/lib/utils";

type Row = Record<string, unknown> & { id: string };

function emptyValue(f: FieldDef): unknown {
  switch (f.type) {
    case "boolean":
      return false;
    case "number":
      return 0;
    case "images":
    case "metrics":
      return [];
    default:
      return "";
  }
}

function toFormValue(f: FieldDef, v: unknown): unknown {
  if (v == null) return emptyValue(f);
  if (f.type === "tags") return Array.isArray(v) ? v.join(", ") : String(v);
  return v;
}

export function ContentManager({ collection, rows, error }: { collection: Collection; rows: Row[]; error?: string }) {
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [query, setQuery] = useState("");
  const [busy, startBusy] = useTransition();
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return rows;
    return rows.filter((r) => [collection.titleField, collection.subtitleField].some((k) => k && String(r[k] ?? "").toLowerCase().includes(q)));
  }, [rows, query, collection]);

  const flash = (m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(""), 2500);
  };

  const onDelete = (r: Row) => {
    if (!window.confirm(`Delete “${String(r[collection.titleField])}”? This can't be undone.`)) return;
    startBusy(async () => {
      const res = await deleteItem(collection.key, r.id);
      flash(res.ok ? "Deleted" : res.error);
      router.refresh();
    });
  };

  const onToggle = (r: Row) =>
    startBusy(async () => {
      const res = await togglePublished(collection.key, r.id, !r.published);
      flash(res.ok ? (r.published ? "Unpublished" : "Published") : res.error);
      router.refresh();
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{collection.label}</h1>
          <p className="mt-1 max-w-2xl text-muted">{collection.description}</p>
        </div>
        <button onClick={() => setEditing("new")} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
          <Plus className="h-4 w-4" /> New {collection.singular.toLowerCase()}
        </button>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <div className="card overflow-hidden">
        <div className="flex items-center gap-3 border-b border-brand-100 p-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${collection.label.toLowerCase()}…`} className="input py-2.5 pl-10" />
          </div>
          {busy && <Loader2 className="h-5 w-5 animate-spin text-brand-600" />}
          {msg && <span className="text-sm text-muted">{msg}</span>}
        </div>
        <ul className="divide-y divide-brand-50">
          {filtered.map((r) => {
            const img = collection.imageField ? (r[collection.imageField] as string | null) : null;
            const preview = collection.previewPath && r.slug && r.published ? collection.previewPath.replace(":slug", String(r.slug)) : null;
            return (
              <li key={r.id} className="flex items-center gap-4 px-4 py-3.5 hover:bg-brand-50/40 sm:px-5">
                {collection.imageField && (
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-brand-100 bg-brand-50">
                    {img && <Image src={img} alt="" fill sizes="48px" className="object-cover" />}
                  </span>
                )}
                <button onClick={() => setEditing(r)} className="min-w-0 flex-1 text-left">
                  <span className="block truncate font-semibold hover:text-brand-700">{String(r[collection.titleField] ?? "Untitled")}</span>
                  {collection.subtitleField && r[collection.subtitleField] ? (
                    <span className="block truncate text-sm text-muted">{String(r[collection.subtitleField])}</span>
                  ) : null}
                </button>
                <button
                  onClick={() => onToggle(r)}
                  disabled={busy}
                  className={cn(
                    "hidden rounded-full px-2.5 py-1 text-xs font-semibold sm:inline-flex",
                    r.published ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-700",
                  )}
                  title="Click to toggle"
                >
                  {r.published ? "Published" : "Draft"}
                </button>
                {preview && (
                  <a href={preview} target="_blank" rel="noopener noreferrer" className="rounded-lg p-2 text-muted hover:bg-brand-50 hover:text-brand-700" aria-label="View on site">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button onClick={() => setEditing(r)} className="rounded-lg p-2 text-muted hover:bg-brand-50 hover:text-brand-700" aria-label="Edit">
                  <Pencil className="h-4 w-4" />
                </button>
                <button onClick={() => onDelete(r)} disabled={busy} className="rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600" aria-label="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            );
          })}
          {!filtered.length && (
            <li className="px-5 py-14 text-center text-muted">
              {rows.length ? "Nothing matches your search." : `No ${collection.label.toLowerCase()} yet. Click “New ${collection.singular.toLowerCase()}” to add one.`}
            </li>
          )}
        </ul>
      </div>

      {editing && (
        <Editor
          key={editing === "new" ? "new" : editing.id}
          collection={collection}
          row={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={(m) => {
            setEditing(null);
            flash(m);
            router.refresh();
          }}
        />
      )}
    </div>
  );
}

function Editor({
  collection,
  row,
  onClose,
  onSaved,
}: {
  collection: Collection;
  row: Row | null;
  onClose: () => void;
  onSaved: (msg: string) => void;
}) {
  const [values, setValues] = useState<Record<string, unknown>>(() =>
    Object.fromEntries(collection.fields.map((f) => [f.name, row ? toFormValue(f, row[f.name]) : emptyValue(f)])),
  );
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const [dirty, setDirty] = useState(false);

  const close = () => {
    if (dirty && !window.confirm("Discard unsaved changes?")) return;
    onClose();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  const set = (name: string, v: unknown) => {
    setValues((prev) => ({ ...prev, [name]: v }));
    setDirty(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    start(async () => {
      const res = await saveItem(collection.key, row?.id ?? null, values);
      if (res.ok) onSaved(row ? "Saved" : `${collection.singular} created`);
      else setError(res.error);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/30 backdrop-blur-sm" onClick={close}>
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-3xl animate-fade-up flex-col bg-white shadow-2xl"
        aria-label={`${row ? "Edit" : "New"} ${collection.singular}`}
      >
        <div className="flex items-center justify-between border-b border-brand-100 px-6 py-4">
          <h2 className="text-lg font-bold">
            {row ? "Edit" : "New"} {collection.singular.toLowerCase()}
          </h2>
          <button type="button" onClick={close} className="rounded-full p-2 hover:bg-brand-50" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {collection.fields.map((f) => (
              <div key={f.name} className={cn((f.full || ["markdown", "textarea", "image", "images", "metrics"].includes(f.type)) && "sm:col-span-2")}>
                {f.type !== "boolean" && (
                  <label htmlFor={`f-${f.name}`} className="label">
                    {f.label} {f.required && <span className="text-brand-600">*</span>}
                  </label>
                )}
                <FieldInput field={f} value={values[f.name]} onChange={(v) => set(f.name, v)} folder={collection.key} />
                {f.help && <p className="mt-1 text-xs text-muted">{f.help}</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-brand-100 px-6 py-4">
          {error ? <p className="text-sm text-red-600">{error}</p> : <span />}
          <div className="flex gap-2">
            <button type="button" onClick={close} className="rounded-full px-4 py-2.5 text-sm font-semibold text-muted hover:bg-brand-50">
              Cancel
            </button>
            <button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60">
              {pending && <Loader2 className="h-4 w-4 animate-spin" />} Save
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function FieldInput({ field: f, value, onChange, folder }: { field: FieldDef; value: unknown; onChange: (v: unknown) => void; folder: string }) {
  const id = `f-${f.name}`;
  switch (f.type) {
    case "boolean":
      return <Toggle checked={Boolean(value)} onChange={onChange} label={f.label} />;
    case "textarea":
      return <textarea id={id} rows={3} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className="input" placeholder={f.placeholder} />;
    case "markdown":
      return <MarkdownInput value={String(value ?? "")} onChange={onChange} />;
    case "image":
      return <ImageUpload value={String(value ?? "")} onChange={onChange} folder={folder} />;
    case "images":
      return <ImagesInput value={(value as string[]) ?? []} onChange={onChange} folder={folder} />;
    case "metrics":
      return <MetricsInput value={(value as { label: string; value: string }[]) ?? []} onChange={onChange} />;
    case "number":
      return <input id={id} type="number" value={Number(value ?? 0)} onChange={(e) => onChange(e.target.value)} className="input" />;
    case "select":
      return (
        <select id={id} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className="input">
          <option value="">Select…</option>
          {f.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      );
    default:
      return (
        <input
          id={id}
          type={f.type === "url" ? "url" : "text"}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className="input"
          placeholder={f.placeholder}
        />
      );
  }
}
