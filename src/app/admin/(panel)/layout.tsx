import { Suspense } from "react";
import { Loader2, LogOut } from "lucide-react";
import { AdminSidebar } from "@/components/admin/sidebar";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { requireAdmin } from "@/lib/admin/auth";
import { logout } from "../actions";
import { NotConfigured } from "./not-configured";

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <AdminSidebar>
        <Suspense fallback={null}>
          <SignedInAs />
        </Suspense>
      </AdminSidebar>
      <div className="lg:pl-64">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
          <Suspense
            fallback={
              <div className="flex items-center gap-3 py-20 text-muted">
                <Loader2 className="h-5 w-5 animate-spin" /> Loading…
              </div>
            }
          >
            <Guard>{children}</Guard>
          </Suspense>
        </div>
      </div>
    </>
  );
}

async function Guard({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) return <NotConfigured />;
  await requireAdmin();
  return <>{children}</>;
}

async function SignedInAs() {
  if (!isSupabaseConfigured) return null;
  const { user } = await requireAdmin();
  return (
    <div className="px-3">
      <p className="truncate text-xs text-muted" title={user.email}>
        {user.email}
      </p>
      <form action={logout}>
        <button className="mt-2 flex items-center gap-2 text-sm font-medium text-red-600 hover:underline">
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </form>
    </div>
  );
}
