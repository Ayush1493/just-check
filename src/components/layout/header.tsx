"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { mainNav } from "@/lib/site";
import type { Service } from "@/lib/content/services";
import type { Industry } from "@/lib/content/industries";
import { cn, digits } from "@/lib/utils";
import { industryIcons, serviceIcons } from "../icons";
import { Logo } from "./logo";
import { LinkButton } from "../ui/button";

/** Menu entries, built on the server so the full service/industry content stays out of the browser bundle. */
export type HeaderMenus = {
  services: { href: string; label: string; text: string; icon: Service["icon"] }[];
  industries: { href: string; label: string; text: string; icon: Industry["icon"] }[];
};

export function Header({ phone, logoUrl, name, menus: menuData }: { phone: string; logoUrl: string; name: string; menus: HeaderMenus }) {
  const menus = {
    services: menuData.services.map((m) => ({ ...m, Icon: serviceIcons[m.icon] })),
    industries: menuData.industries.map((m) => ({ ...m, Icon: industryIcons[m.icon] })),
  };
  const [pathname, setPathname] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<null | "services" | "industries">(null);
  const [mobileSection, setMobileSection] = useState<null | "services" | "industries">(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      // Hide while scrolling down, reveal on the way up.
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  const onRouteChange = (p: string) => {
    setPathname(p);
    setMobileOpen(false);
    setOpenMenu(null);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (pathname ? (href === "/" ? pathname === "/" : pathname.startsWith(href)) : false);

  const open = (m: "services" | "industries") => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(m);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 w-full px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5",
        hidden && !mobileOpen && openMenu === null && "-translate-y-[130%]",
      )}
    >
      <Suspense fallback={null}>
        <PathnameWatcher onChange={onRouteChange} />
      </Suspense>
      <div
        className={cn(
          "mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-4 rounded-full border pl-4 pr-2 transition-all duration-300 sm:pl-5 lg:h-16",
          scrolled || mobileOpen
            ? "border-ink/[0.07] bg-white/80 shadow-[0_10px_40px_-16px_rgb(43_15_93/0.35)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Logo logoUrl={logoUrl} name={name} />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) =>
            item.menu ? (
              <div key={item.href} className="relative" onMouseEnter={() => open(item.menu!)} onMouseLeave={scheduleClose}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-ink/[0.04]",
                    isActive(item.href) ? "bg-ink/[0.05] text-ink" : "text-ink/70",
                  )}
                  aria-haspopup="true"
                  aria-expanded={openMenu === item.menu}
                  onFocus={() => open(item.menu!)}
                >
                  {item.label}
                  <ChevronDown className={cn("h-4 w-4 transition-transform", openMenu === item.menu && "rotate-180")} />
                </Link>
                <div
                  className={cn(
                    "absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-200",
                    openMenu === item.menu ? "visible opacity-100" : "invisible -translate-y-1 opacity-0",
                  )}
                >
                  <div className="grid grid-cols-2 gap-1 rounded-[1.75rem] border border-white/10 bg-ink p-3 shadow-lift">
                    {menus[item.menu].map(({ href, label, text, Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        className="group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-white/[0.06]"
                        onBlur={scheduleClose}
                        onFocus={() => open(item.menu!)}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-brand-300 transition-colors group-hover:bg-zest group-hover:text-ink">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-white">{label}</span>
                          <span className="block text-xs leading-snug text-white/55">{text}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-ink/[0.04]",
                  isActive(item.href) ? "bg-ink/[0.05] text-ink" : "text-ink/70",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a href={`tel:+${digits(phone)}`} className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-ink/70 hover:text-ink">
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">{phone}</span>
            <span className="xl:hidden">Call Now</span>
          </a>
          <LinkButton href="/contact" size="md" variant="dark">
            Free consultation
          </LinkButton>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </header>

      {/* Mobile menu: outside <header> so the header's backdrop-filter doesn't trap this fixed panel */}
      <div
        className={cn(
          "fixed inset-0 z-40 overflow-y-auto bg-paper pt-20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          mobileOpen ? "visible opacity-100" : "invisible -translate-y-4 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-6">
          {mainNav.map((item) =>
            item.menu ? (
              <div key={item.href} className="border-b border-ink/[0.07]">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-left font-display text-3xl font-semibold tracking-tight"
                  aria-expanded={mobileSection === item.menu}
                  onClick={() => setMobileSection((s) => (s === item.menu ? null : item.menu!))}
                >
                  {item.label}
                  <ChevronDown className={cn("h-5 w-5 text-brand-600 transition-transform", mobileSection === item.menu && "rotate-180")} />
                </button>
                {mobileSection === item.menu && (
                  <div className="mb-3 flex flex-col gap-1 pl-2">
                    <Link href={item.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50">
                      All {item.label.toLowerCase()}
                    </Link>
                    {menus[item.menu].map(({ href, label, Icon }) => (
                      <Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink/80 hover:bg-brand-50">
                        <Icon className="h-4 w-4 text-brand-600" />
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn("border-b border-ink/[0.07] py-4 font-display text-3xl font-semibold tracking-tight", isActive(item.href) && "text-brand-600")}
              >
                {item.label}
              </Link>
            ),
          )}
          <div className="mt-6 flex flex-col gap-3">
            <LinkButton href="/contact" size="lg">
              Get Free Consultation
            </LinkButton>
            <LinkButton href={`tel:+${digits(phone)}`} variant="secondary" size="lg">
              <Phone className="h-4 w-4" /> Call {phone}
            </LinkButton>
          </div>
        </nav>
      </div>
    </>
  );
}

function PathnameWatcher({ onChange }: { onChange: (p: string) => void }) {
  const pathname = usePathname();
  const cb = useRef(onChange);
  useEffect(() => {
    cb.current = onChange;
  });
  useEffect(() => {
    cb.current(pathname);
  }, [pathname]);
  return null;
}
