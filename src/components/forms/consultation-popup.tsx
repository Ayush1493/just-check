"use client";

import { usePathname } from "next/navigation";
import { Suspense, lazy, useCallback, useEffect, useState } from "react";

const ConsultationDialog = lazy(() => import("./consultation-dialog"));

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
    // Start downloading the popup's code a little before it is shown.
    const preload = setTimeout(() => void import("./consultation-dialog"), Math.max(0, DELAY_MS - 1200));
    return () => {
      clearTimeout(t);
      clearTimeout(preload);
    };
  }, [pathname, open]);

  const close = useCallback(() => {
    setOpen(false);
    try {
      if (localStorage.getItem(STORE_KEY) !== "done") localStorage.setItem(STORE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  }, []);

  // Close on Escape and lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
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
    <Suspense fallback={null}>
      <ConsultationDialog onClose={close} />
    </Suspense>
  );
}
