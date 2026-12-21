"use client";

import { Phone } from "lucide-react";
import { digits, whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "../icons";
import { track } from "../analytics/track";

/** Floating WhatsApp button (all pages) + sticky call/WhatsApp bar on mobile. */
export function FloatingActions({ whatsapp, message, phone }: { whatsapp: string; message: string; phone: string }) {
  const wa = whatsappLink(whatsapp, message);
  const page = () => window.location.pathname;
  const tel = `tel:+${digits(phone)}`;

  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onClick={() => track("whatsapp_click", { page: page() })}
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.7)] transition hover:scale-105 sm:flex"
      >
        <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WhatsAppIcon className="h-7 w-7" />
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 sm:inline">
          WhatsApp Us
        </span>
      </a>

      <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-1.5 rounded-full bg-ink/90 p-1.5 shadow-lift backdrop-blur-lg sm:hidden">
        <a
          href={tel}
          onClick={() => track("call_click", { page: page() })}
          className="flex items-center justify-center gap-2 rounded-full bg-white/10 py-3 text-sm font-medium text-white active:scale-95"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { page: page() })}
          className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-medium text-white active:scale-95"
        >
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </>
  );
}
