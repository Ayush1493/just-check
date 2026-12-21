import { useId } from "react";
import type { SVGProps } from "react";
import {
  Bot,
  Building2,
  Code2,
  Coffee,
  Factory,
  GraduationCap,
  Layers,
  Megaphone,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/lib/content/services";
import type { Industry } from "@/lib/content/industries";

export const serviceIcons: Record<Service["icon"], LucideIcon> = {
  social: Users,
  meta: Megaphone,
  chatgpt: Bot,
  web: Code2,
};

export const industryIcons: Record<Industry["icon"], LucideIcon> = {
  realestate: Building2,
  education: GraduationCap,
  solar: Sun,
  manufacturing: Factory,
  cafe: Coffee,
  other: Layers,
};

type P = SVGProps<SVGSVGElement>;

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.8.7.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.33-8.02" />
    </svg>
  );
}

export function InstagramIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.45 1.5-1.45h1.5V4.5a20 20 0 0 0-2.2-.11c-2.2 0-3.7 1.34-3.7 3.8v2.3H8.1v3h2.5V21h2.9Z" />
    </svg>
  );
}

export function LinkedinIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 8.98H3.56V20h3.38V8.98ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.7c0-3.06-1.63-4.98-4.3-4.98-1.5 0-2.48.82-2.9 1.6V8.98H9.88V20h3.38v-5.77c0-1.47.42-2.6 2.03-2.6 1.58 0 1.77 1.46 1.77 2.7V20h3.38v-6.3Z" />
    </svg>
  );
}

export function YoutubeIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
    </svg>
  );
}

/** Text wordmark used until the official logo is uploaded in /admin/settings. */
/** The Advolv mark: a navy "A" crossed by a violet-to-magenta swoosh. Kept in sync with scripts/brand-mark.mjs. */
export function LogoMark({ className, light }: { className?: string; light?: boolean }) {
  const id = `am${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="20 42 700 700" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="52" y1="722" x2="680" y2="290" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7332cc" />
          <stop offset="1" stopColor="#c452c6" />
        </linearGradient>
      </defs>
      <path d="M430 62 L614 632 L500 650 L405 268 L292 498 L140 572 Z" fill={light ? "#ffffff" : "#33264f"} />
      <path d="M52 722 C95 660 125 600 152 556 C260 494 420 432 525 384 C590 352 632 318 660 283 C682 296 688 328 674 346 C624 416 528 458 434 502 C338 548 294 602 246 652 C192 704 124 722 52 722 Z" fill={`url(#${id})`} />
    </svg>
  );
}
