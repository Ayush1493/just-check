"use client";

import Image from "next/image";
import { useRef, useState, useTransition } from "react";
import { Eye, ImagePlus, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { uploadImage } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

export function ImageUpload({
  value,
  onChange,
  folder,
  compact,
}: {
  value: string;
  onChange: (url: string) => void;
  folder: string;
  compact?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const pick = (file: File | undefined) => {
    if (!file) return;
    setError("");
    const fd = new FormData();
    fd.set("file", file);
    fd.set("folder", folder);
    start(async () => {
      const res = await uploadImage(fd);
      if (res.ok) onChange(res.url);
      else setError(res.error);
      if (ref.current) ref.current.value = "";
    });
  };

  return (
    <div>
      <div className={cn("flex gap-4", compact ? "items-center" : "flex-col sm:flex-row sm:items-center")}>
        <div
          className={cn(
            "relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-brand-200 bg-brand-50/50",
            compact ? "h-16 w-16" : "h-32 w-full sm:w-52",
          )}
        >
          {value ? (
            <Image src={value} alt="" fill sizes="208px" className="object-contain p-1" />
          ) : (
            <ImagePlus className="h-6 w-6 text-brand-300" />
          )}
          {pending && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/70">
              <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => ref.current?.click()}
              disabled={pending}
              className="rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {value ? "Replace image" : "Upload image"}
            </button>
            {value && (
              <button type="button" onClick={() => onChange("")} className="rounded-full border border-brand-200 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50">
                Remove
              </button>
            )}
          </div>
          {!compact && (
            <input
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="…or paste an image URL"
              className="input py-2 text-xs"
            />
          )}
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>
      <input ref={ref} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
    </div>
  );
}

export function ImagesInput({ value, onChange, folder }: { value: string[]; onChange: (v: string[]) => void; folder: string }) {
  const [adding, setAdding] = useState("");
  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {value.map((src, i) => (
            <div key={src + i} className="group relative aspect-square overflow-hidden rounded-xl border border-brand-100 bg-brand-50">
              <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              <button
                type="button"
                onClick={() => onChange(value.filter((_, j) => j !== i))}
                className="absolute right-1 top-1 rounded-full bg-white/90 p-1 text-red-600 opacity-0 shadow group-hover:opacity-100"
                aria-label="Remove image"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
      <ImageUpload
        compact
        folder={folder}
        value={adding}
        onChange={(url) => {
          if (url) onChange([...value, url]);
          setAdding("");
        }}
      />
    </div>
  );
}

export function MetricsInput({ value, onChange }: { value: { label: string; value: string }[]; onChange: (v: { label: string; value: string }[]) => void }) {
  const update = (i: number, k: "label" | "value", v: string) => onChange(value.map((m, j) => (j === i ? { ...m, [k]: v } : m)));
  return (
    <div className="space-y-2">
      {value.map((m, i) => (
        <div key={i} className="flex gap-2">
          <input value={m.value} onChange={(e) => update(i, "value", e.target.value)} placeholder="Value e.g. 1,250" className="input w-36 py-2" />
          <input value={m.label} onChange={(e) => update(i, "label", e.target.value)} placeholder="Label e.g. Qualified leads" className="input flex-1 py-2" />
          <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="rounded-xl px-2 text-red-600 hover:bg-red-50" aria-label="Remove metric">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, { label: "", value: "" }])} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
        <Plus className="h-4 w-4" /> Add metric
      </button>
    </div>
  );
}

export function MarkdownInput({ value, onChange, rows = 14 }: { value: string; onChange: (v: string) => void; rows?: number }) {
  const [tab, setTab] = useState<"write" | "preview">("write");
  return (
    <div className="overflow-hidden rounded-xl border border-brand-100">
      <div className="flex items-center gap-1 border-b border-brand-100 bg-brand-50/60 px-2 py-1.5">
        {(["write", "preview"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold capitalize",
              tab === t ? "bg-white text-brand-700 shadow-sm" : "text-muted hover:text-ink",
            )}
          >
            {t === "write" ? <Pencil className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />} {t}
          </button>
        ))}
        <span className="ml-auto pr-2 text-[11px] text-muted">Markdown: ## Heading, **bold**, - list, [link](https://…)</span>
      </div>
      {tab === "write" ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} className="block w-full resize-y border-0 p-4 font-mono text-sm focus:outline-none" />
      ) : (
        <div className="prose prose-sm max-w-none p-4 prose-headings:font-display prose-a:text-brand-700" style={{ minHeight: rows * 20 }}>
          {value ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown> : <p className="text-muted">Nothing to preview.</p>}
        </div>
      )}
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn("relative h-6 w-11 rounded-full transition", checked ? "bg-brand-600" : "bg-slate-300")}
      >
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", checked ? "left-[22px]" : "left-0.5")} />
      </button>
      <span className="text-sm font-medium">{label}</span>
    </label>
  );
}
