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
  // getClaims verifies the session token's signature locally (asymmetric signing keys, cached),
  // saving a round trip to Supabase Auth on every admin request. is_admin() still runs in the
  // database with the same token, so access is checked server-side by Postgres as well.
  const { data, error: claimsError } = await db.auth.getClaims();
  const claims = data?.claims;
  if (claimsError || !claims?.sub) redirect("/admin/login");
  const { data: isAdmin, error } = await db.rpc("is_admin");
  if (error || !isAdmin) redirect("/admin/login?error=forbidden");
  const user = { id: claims.sub, email: typeof claims.email === "string" ? claims.email : "" };
  return { db, user };
});

export type AdminContext = Awaited<ReturnType<typeof requireAdmin>>;
