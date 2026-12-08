# Tend — landing site

Waitlist site for the Tend wearable AI bracelet concept. Project brief: `../CLAUDE.md`.

Stack: Next.js (App Router) · TypeScript · Tailwind v4 · shadcn-style structure (`components/ui`, `lib/utils.ts`) · Framer Motion · lucide-react. Deploys to Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. With no storage keys set, waitlist signups are only printed in the terminal (dev only).

## Waitlist storage

Copy `.env.example` to `.env.local` and set **one** option.

**Supabase (recommended):** create a project, then run in the SQL editor:

```sql
create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  email text not null unique,
  platform text check (platform in ('iphone','android')),
  use_case text check (char_length(use_case) <= 280),
  created_at timestamptz not null default now()
);
alter table public.waitlist enable row level security;
-- No public policies: only the server (service role key) can read or write.
```

Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (server-only, never `NEXT_PUBLIC_`).

**Resend:** set `RESEND_API_KEY` and `RESEND_AUDIENCE_ID`. Only the email is stored there.

In production with neither set, the form returns "The waitlist isn't open yet."

The API route (`app/api/waitlist/route.ts`) validates email, ignores the honeypot field, and applies a basic per-IP rate limit (in-memory, best effort on serverless).

## Media

- **Product renders:** `public/renders/bracelet-black.webp` and `bracelet-white.webp` (used everywhere via `components/site/product-image.tsx`, which also recolors the LED for the scroll section). Replace the files to update the site. Prompts: `../docs/render-prompts.md`.
- **Internal views:** drop transparent PNGs named `inside-exploded.png`, `inside-xray.png` and/or `inside-section.png` into `public/renders/`. The "Inside" section shows whichever exist (restart `npm run dev` or rebuild after adding).

## Hard rules (from CLAUDE.md §7)

- "Concept in development" stays visible. No price, no order flow.
- Renders tagged "Concept render", videos tagged "AI-generated concept video".
- No testimonials, user counts, press logos or invented stats.
- Privacy Policy and Terms (`/privacy`, `/terms`) are **drafts pending legal review**.

## Deploy

Push to GitHub, import in Vercel, add the env vars, deploy.
