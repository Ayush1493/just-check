import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { authClient } from "../supabase/server";

/**
 * Data Access Layer for /admin. Verifies the signed-in user is listed in
 * public.admin_users. Call it in every admin page AND every admin Server Action.
 */
export const requireAdmin = cache(async () => {
  // Always request-time: admin output must never be prerendered.
  await connection();
  const db = await authClient();
  // Not configured yet → the login page explains the setup steps.
  if (!db) redirect("/admin/login");
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: isAdmin, error } = await db.rpc("is_admin");
  if (error || !isAdmin) redirect("/admin/login?error=forbidden");
  return { db, user };
});

export type AdminContext = Awaited<ReturnType<typeof requireAdmin>>;
