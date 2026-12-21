import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LogoMark } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-gradient-to-b from-lavender to-white px-6">
      <div className="max-w-md text-center">
        <LogoMark className="mx-auto h-14 w-14" />
        <p className="mt-8 font-display text-7xl font-extrabold text-brand-600">404</p>
        <h1 className="mt-4 text-2xl font-bold">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-muted">The page you&apos;re looking for may have moved. Let&apos;s get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <Link href="/contact" className="rounded-full border border-brand-200 px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
