import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/icons";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-brand-50 via-white to-lavender px-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <LogoMark className="h-12 w-12" />
          <h1 className="mt-4 text-2xl font-bold">Advolv Media Admin</h1>
          <p className="mt-1 text-sm text-muted">Sign in to manage leads and website content.</p>
        </div>
        <div className="card p-6 shadow-lift">
          {isSupabaseConfigured ? (
            <LoginForm />
          ) : (
            <div className="space-y-3 text-sm">
              <p className="font-semibold text-amber-700">Supabase isn&apos;t connected yet.</p>
              <p className="text-muted">
                Add <code className="rounded bg-brand-50 px-1">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code className="rounded bg-brand-50 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and{" "}
                <code className="rounded bg-brand-50 px-1">SUPABASE_SERVICE_ROLE_KEY</code> to <code>.env.local</code>, run the SQL in{" "}
                <code>supabase/migrations</code>, then restart the dev server. See README.md.
              </p>
            </div>
          )}
        </div>
        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-brand-700 hover:underline">
            ← Back to website
          </Link>
        </p>
      </div>
    </main>
  );
}
