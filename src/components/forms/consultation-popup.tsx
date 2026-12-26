"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { QuickInquiryForm } from "./quick-inquiry-form";

const STORE_KEY = "advolv_popup"; // "done" after an enquiry, or the time it was last closed
const SESSION_KEY = "advolv_popup_shown";
const DELAY_MS = 2000;
const SNOOZE_MS = 3 * 24 * 60 * 60 * 1000;
const HIDDEN_ON = ["/contact", "/thank-you", "/privacy-policy", "/terms", "/admin"];

function shouldShow(pathname: string) {
  if (HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return false;
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return false;
    const stored = localStorage.getItem(STORE_KEY);
    if (stored === "done") return false;
    if (stored && Date.now() - Number(stored) < SNOOZE_MS) return false;
  } catch {
    return false;
  }
  return true;
}

/** "Book your consultation" popup. Its submissions fire the Book-Consultation pixel event like every form. */
export function ConsultationPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open || !shouldShow(pathname)) return;
    const t = setTimeout(() => {
      if (!shouldShow(window.location.pathname)) return;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, [pathname, open]);

  const close = useCallback(() => {
    setOpen(false);
    try {
      if (localStorage.getItem(STORE_KEY) !== "done") localStorage.setItem(STORE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  }, []);

  // Close on Escape, lock page scroll, focus the close button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Navigating away (e.g. to /thank-you after submitting) closes it.
  const [openedOn, setOpenedOn] = useState(pathname);
  if (open && openedOn !== pathname) {
    setOpenedOn(pathname);
    setOpen(false);
  } else if (!open && openedOn !== pathname) {
    setOpenedOn(pathname);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div aria-hidden className="absolute inset-0 bg-night/60 backdrop-blur-sm" onClick={close} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        className="relative grid max-h-[92dvh] w-full max-w-3xl animate-fade-up overflow-y-auto rounded-t-[2rem] bg-white shadow-lift sm:grid-cols-5 sm:rounded-[2rem]"
      >
        <button
          ref={closeRef}
          onClick={close}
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
