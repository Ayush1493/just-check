# Advolv Media: Website

Lead-generation website for **Advolv Media** (“Ads that evolve as you grow.”), built from the development brief in the parent folder.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (database, auth, storage) · Resend (email) · Zod

---

## Quick start (local)

```bash
cd web
npm install
cp .env.example .env.local   # optional at first
npm run dev                  # http://localhost:3000
```

The site works **without any keys**:
- Public pages render with built-in content and placeholder contact details.
- Form submissions are validated and logged to the server console (not stored).
- `/admin` redirects to a login page that explains the setup steps.

Other scripts: `npm run build`, `npm start`, `npm run lint`.

---

## 1. Connect Supabase (leads + admin panel)

1. Create a project at [supabase.com](https://supabase.com).
2. **SQL Editor** → paste and run `supabase/migrations/0001_init.sql`, then `supabase/migrations/0002_grants.sql`
   (or run `npx supabase db push --db-url "<your connection string>"` from this folder).
   The second file grants table permissions, which newer Supabase projects no longer add automatically.
   It creates tables (`leads`, `posts`, `case_studies`, `testimonials`, `client_logos`, `faqs`, `site_settings`, `admin_users`), Row Level Security policies, and a public `media` storage bucket.
3. Add your admin email:
   ```sql
   insert into public.admin_users (email) values ('you@yourdomain.com');
   ```
4. **Authentication → Users → Add user**: create the same email with a password.
   Recommended: **Authentication → Providers → Email → disable “Allow new users to sign up”**.
5. **Project Settings → API**: copy the URL, `anon` key and `service_role` key into `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...      # server-only, never expose
   ```
6. Restart `npm run dev` and sign in at **/admin**.

**Security model:** the public site reads only *published* content with the anon key. Leads are inserted server-side with the service-role key (no public insert policy). Admin reads and writes go through the signed-in user's session and are allowed only for emails in `admin_users`.

## 2. Lead email notifications (Resend)

1. Create an account at [resend.com](https://resend.com) and verify your sending domain.
2. Set in `.env.local`:
   ```
   RESEND_API_KEY=re_...
   RESEND_FROM_EMAIL="Advolv Media <leads@yourdomain.com>"
   LEAD_NOTIFY_EMAIL=sales@yourdomain.com      # or set it in /admin/settings
   ```
Emails are sent after the response (`after()`), so visitors never wait, and an email failure never loses a lead.

## 3. Deploy to Vercel

1. Push the `web` folder to a Git repo and import it in Vercel (root directory: `web`).
2. Add all variables from `.env.example` in **Project → Settings → Environment Variables**. Set `NEXT_PUBLIC_SITE_URL` to `https://advolvmedia.online` (used for canonical URLs, sitemap and email links).
3. Deploy, then connect your domain.

---

## What's included

### Public pages
| Route | Notes |
|---|---|
| `/` | Hero, trust bar, services, industries, why us, stats band, case studies*, 5-step process, quick inquiry form, testimonials*, FAQs, CTA |
| `/about` | Mission, vision, approach, stats, process |
| `/services`, `/services/[slug]` | 4 service pages: problems → deliverables → process → packages → case studies* → FAQs → inquiry form |
| `/industries`, `/industries/[slug]` | 6 industry pages: challenges, approach, relevant services, case studies*, FAQs, form |
| `/work`, `/work/[slug]` | Portfolio and case studies (managed in admin) |
| `/blog`, `/blog/[slug]` | Articles in Markdown (managed in admin) |
| `/contact` | 6-step detailed requirement form (Form B) |
| `/thank-you` | Next steps, WhatsApp/call CTAs, fires the lead conversion event |
| `/privacy-policy`, `/terms` | **Templates**: review before launch |

\* Sections marked * **hide automatically** until real, published entries exist. No sample or fake proof is ever shown.

**Pricing:** Meta Ads packages (₹10k/15k/20k) appear on `/services/meta-advertising`; social media packages (₹25k/30k/35k) on `/services/social-media-marketing`. Each “Get Started” button pre-fills the contact form. Edit them in `src/lib/content/services.ts`.

### Lead capture
- **Form A** (quick, 5 fields) on the homepage, service, industry and blog pages; **Form B** (6 steps) on `/contact`.
- Zod validation in the browser *and* on the server; the submit button locks to prevent double submissions.
- Spam protection: hidden honeypot field, minimum fill time, per-IP rate limit (in-memory, best-effort on serverless) and a 2-minute duplicate check.
- Each lead stores the date/time, source page, referrer and UTM/gclid/fbclid.
- Floating WhatsApp button (desktop), sticky Call/WhatsApp bar (mobile), click-to-call in the header.

### Admin panel (`/admin`)
- **Dashboard**: lead counts and a launch checklist.
- **Leads**: search, filter (status/form/service/industry), detail panel with call/WhatsApp/email buttons, status pipeline, internal notes, delete, **CSV export**.
- **Blog Posts, Case Studies, Testimonials, Client Logos, FAQs**: create/edit/delete, publish toggle, image upload to Supabase Storage, Markdown editor with preview.
- **Site Settings**: logo, phone, WhatsApp, email, address, socials, stats, notification email, GA4/GTM/Pixel IDs. Changes go live immediately.

FAQs added in admin for a page (e.g. `service:meta-advertising`) replace that page's built-in FAQs.

### Analytics & SEO
- GA4, GTM and Meta Pixel load **only after cookie consent**. `generate_lead` (GA4/GTM) and `Lead` (Pixel) fire on `/thank-you` only after a real submission; `whatsapp_click` and `call_click` events are also tracked.
- IDs come from env (`NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`) or `/admin/settings`.
- Unique titles/descriptions per page, canonical URLs, `sitemap.xml`, `robots.txt`, and Organization/LocalBusiness, Service, FAQPage, BreadcrumbList and BlogPosting JSON-LD.

---

## Before launch: info needed from Advolv Media
- [ ] Original logo (upload in **/admin/settings**; until then a text wordmark is shown)
- [ ] Official phone, WhatsApp, email, address, Google Maps link
- [ ] Social profile URLs
- [ ] Approved client logos, case studies with verified numbers, genuine testimonials
- [ ] Legal review of Privacy Policy and Terms (add registered business details and jurisdiction)
- [ ] GA4 / GTM / Meta Pixel access
- [ ] Resend domain verification

## Project structure
```
web/
├─ supabase/migrations/0001_init.sql   # database, RLS, storage
├─ src/
│  ├─ app/(site)/…          # public pages
│  ├─ app/admin/…           # admin login + panel, server actions
│  ├─ app/actions/lead.ts   # form submission server actions
│  ├─ components/           # layout, sections, forms, admin UI
│  ├─ lib/content/          # services, industries, home copy (edit text here)
│  ├─ lib/site.ts           # default settings / placeholders
│  ├─ lib/data.ts           # cached Supabase reads (tagged; admin edits refresh them)
│  └─ proxy.ts              # admin session refresh + route guard
```
