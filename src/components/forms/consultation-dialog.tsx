"use client";

import { useEffect, useRef } from "react";
import { Check, X } from "lucide-react";
import { QuickInquiryForm } from "./quick-inquiry-form";

/** The popup's content. Loaded only when the popup opens, so it costs nothing on first page load. */
export default function ConsultationDialog({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div aria-hidden className="absolute inset-0 bg-night/60 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        className="relative grid max-h-[92dvh] w-full max-w-3xl animate-fade-up overflow-y-auto rounded-t-[2rem] bg-white shadow-lift sm:grid-cols-5 sm:rounded-[2rem]"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:bg-ink/5 sm:text-ink sm:hover:bg-ink/10"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative overflow-hidden bg-night p-7 text-white sm:col-span-2 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgb(118_55_235/0.75),transparent)]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-20 -right-10 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,rgb(214_255_79/0.22),transparent)]" />
          <p className="relative text-xs font-semibold uppercase tracking-[0.14em] text-zest">Free strategy call</p>
          <h2 id="popup-title" className="relative mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-[2.1rem]">
            Book your consultation <span className="accent text-zest">now</span>
          </h2>
          <ul className="relative mt-6 hidden space-y-3 text-sm text-white/80 sm:block">
            {["A call back within one business day", "A plan built around your goals", "Clear pricing, no obligation"].map((t) => (
              <li key={t} className="flex gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-zest" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:col-span-3 sm:p-8">
          <p className="mb-5 pr-10 text-sm text-muted">Tell us a little about your business. It takes less than a minute.</p>
          <QuickInquiryForm idPrefix="popup" formName="Popup" compact />
        </div>
      </div>
    </div>
  );
}
