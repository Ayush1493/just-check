-- Table privileges for the Data API roles.
-- Newer Supabase projects no longer grant these automatically. Row Level Security
-- (enabled on every table in 0001) still decides which rows each role can see.

grant usage on schema public to anon, authenticated, service_role;

-- Public website: read published content and settings.
grant select on public.posts, public.case_studies, public.testimonials,
  public.client_logos, public.faqs, public.site_settings to anon, authenticated;

-- Signed-in admins (policies check public.is_admin()).
grant insert, update, delete on public.posts, public.case_studies, public.testimonials,
  public.client_logos, public.faqs, public.site_settings to authenticated;
grant select, update, delete on public.leads to authenticated;
grant select on public.admin_users to authenticated;

-- Server-side key: inserts leads and bypasses RLS.
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role, authenticated;
