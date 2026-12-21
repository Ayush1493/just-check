import type { Metadata } from "next";

// Admin pages depend on the signed-in session, so they render per request.
export const instant = false;

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin · Advolv Media" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-[#f7f6fb] text-ink">{children}</div>;
}
