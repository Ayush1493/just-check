import { Database } from "lucide-react";

export function NotConfigured() {
  const steps = [
    "Create a Supabase project at supabase.com.",
    "Open the SQL editor and run supabase/migrations/0001_init.sql.",
    "Add your email to admin_users (last lines of the SQL file) and create the same user under Authentication → Users.",
    "Copy .env.example to .env.local and fill in the Supabase URL, anon key and service-role key.",
    "Restart the dev server (npm run dev).",
  ];
  return (
    <div className="card mx-auto max-w-2xl p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
        <Database className="h-6 w-6" />
      </span>
      <h1 className="mt-5 text-2xl font-bold">Connect Supabase to use the admin panel</h1>
      <p className="mt-2 text-muted">
        The public website works without a database (forms are logged to the server console). To store leads and manage content, finish setup:
      </p>
      <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm text-ink/85">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-muted">Full instructions are in README.md.</p>
    </div>
  );
}
