"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import {
  Briefcase,
  ExternalLink,
  FileText,
  HelpCircle,
  ImageIcon,
  Inbox,
  LayoutDashboard,
  Menu,
  MessageSquareQuote,
  Settings,
  X,
} from "lucide-react";
import { LogoMark } from "../icons";
import { cn } from "@/lib/utils";

export const adminNav = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", Icon: Inbox },
  { href: "/admin/posts", label: "Blog Posts", Icon: FileText },
  { href: "/admin/case-studies", label: "Case Studies", Icon: Briefcase },
  { href: "/admin/testimonials", label: "Testimonials", Icon: MessageSquareQuote },
  { href: "/admin/logos", label: "Client Logos", Icon: ImageIcon },
  { href: "/admin/faqs", label: "FAQs", Icon: HelpCircle },
  { href: "/admin/settings", label: "Site Settings", Icon: Settings },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  return (
    <nav className="flex flex-col gap-1">
      {adminNav.map(({ href, label, Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
            active(href) ? "bg-brand-600 text-white shadow-soft" : "text-ink/75 hover:bg-brand-50 hover:text-brand-700",
          )}
        >
          <Icon className="h-4.5 w-4.5" /> {label}
        </Link>
      ))}
    </nav>
  );
}

function StaticLinks() {
  return (
    <nav className="flex flex-col gap-1">
      {adminNav.map(({ href, label, Icon }) => (
        <Link key={href} href={href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink/75 hover:bg-brand-50">
          <Icon className="h-4.5 w-4.5" /> {label}
        </Link>
      ))}
    </nav>
  );
}

export function AdminSidebar({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-brand-100 bg-white px-4 lg:hidden">
        <Link href="/admin" className="flex items-center gap-2 font-display font-bold">
          <LogoMark className="h-7 w-7" /> Admin
        </Link>
        <button onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" className="rounded-lg p-2 hover:bg-brand-50">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 top-14 z-30 overflow-y-auto bg-white p-4 lg:hidden">
          <NavLinksSuspended onNavigate={() => setOpen(false)} />
          <div className="mt-6 border-t border-brand-100 pt-4">{children}</div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-brand-100 bg-white p-5 lg:flex">
        <Link href="/admin" className="mb-8 flex items-center gap-2.5 px-2">
          <LogoMark className="h-9 w-9" />
          <span className="font-display text-lg font-bold">
            Advolv <span className="text-brand-600">Admin</span>
          </span>
        </Link>
        <NavLinksSuspended />
        <div className="mt-auto space-y-3 border-t border-brand-100 pt-4">
          <a href="/" target="_blank" className="flex items-center gap-2 px-3 text-sm text-muted hover:text-brand-700">
            <ExternalLink className="h-4 w-4" /> View website
          </a>
          {children}
        </div>
      </aside>
    </>
  );
}

function NavLinksSuspended(props: { onNavigate?: () => void }) {
  return (
    <Suspense fallback={<StaticLinks />}>
      <NavLinks {...props} />
    </Suspense>
  );
}
