"use client";

import type { ComponentProps, ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  htmlFor,
  error,
  required,
  hint,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="label">
        {label} {required ? <span className="text-brand-600">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={htmlFor ? `${htmlFor}-error` : undefined} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({ invalid, className, ...rest }: ComponentProps<"input"> & { invalid?: boolean }) {
  return (
    <input
      className={cn("input", invalid && "border-red-400 focus:border-red-500 focus:ring-red-100", className)}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid && rest.id ? `${rest.id}-error` : undefined}
      {...rest}
    />
  );
}

export function Select({
  options,
  placeholder,
  invalid,
  className,
  ...rest
}: ComponentProps<"select"> & { options: string[]; placeholder: string; invalid?: boolean }) {
  return (
    <select
      className={cn(
        "input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%237637eb%22><path d=%22M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z%22/></svg>')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat pr-10",
        invalid && "border-red-400",
        className,
      )}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid && rest.id ? `${rest.id}-error` : undefined}
      {...rest}
    >
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

/** Pill-style radio/checkbox group. */
export function ChoiceGroup({
  name,
  options,
  value,
  onChange,
  multiple,
  invalid,
  columns = 2,
}: {
  name: string;
  options: string[];
  value: string | string[];
  onChange: (v: string | string[]) => void;
  multiple?: boolean;
  invalid?: boolean;
  columns?: 1 | 2 | 3;
}) {
  const selected = (o: string) => (Array.isArray(value) ? value.includes(o) : value === o);
  const toggle = (o: string) => {
    if (multiple) {
      const arr = Array.isArray(value) ? value : [];
      onChange(arr.includes(o) ? arr.filter((x) => x !== o) : [...arr, o]);
    } else onChange(o);
  };
  return (
    <div
      role={multiple ? "group" : "radiogroup"}
      className={cn("grid gap-2.5", columns === 2 && "sm:grid-cols-2", columns === 3 && "sm:grid-cols-3")}
    >
      {options.map((o) => {
        const on = selected(o);
        return (
          <label
            key={o}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition",
              on ? "border-brand-500 bg-brand-50 font-semibold text-brand-800" : "border-brand-100 bg-white hover:border-brand-300",
              invalid && !on && "border-red-300",
            )}
          >
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={o}
              checked={on}
              onChange={() => toggle(o)}
              className="sr-only"
            />
            <span
              aria-hidden
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center border transition",
                multiple ? "rounded-md" : "rounded-full",
                on ? "border-brand-600 bg-brand-600 text-white" : "border-brand-200 bg-white",
              )}
            >
              {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            </span>
            {o}
          </label>
        );
      })}
    </div>
  );
}

/** Off-screen honeypot. Bots fill it; humans never see it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Company website
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
