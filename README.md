# Lumen

**🔗 Live demo: [lumen-career-coach.vercel.app](https://lumen-career-coach.vercel.app/)**

**Lumen is an AI-powered career coach for CS students and new grads** — it scans a
resume against a job description, shows exactly what's breaking the application
(ATS keyword match, formatting, skill gaps), and coaches the user through mock
interviews with STAR-method feedback.

This repo is the full web app: a conversion-focused **marketing landing page**, a real
**authentication** flow, and a database-backed **product dashboard** — built from a
product-requirements doc and a custom brand/design system.

## Highlights

- 🎨 **Custom design system** — brand gradient, type scale, and color tokens implemented
  as Tailwind v4 theme variables; light **and dark mode** via semantic CSS tokens.
- 🧩 **12-section landing page** with an animated ATS "X-Ray" score gauge, an interactive
  callback calculator, and a responsive, accessible layout (skip links, focus rings,
  reduced-motion support).
- 🔐 **Real auth** (Supabase email + password) with protected routes and a graceful
  mock-mode fallback when no backend is configured.
- 🗄️ **Postgres persistence** (Supabase) with Row-Level Security — application tracker,
  saved resumes, and demo-request leads, each scoped to the signed-in user.
- ⚡ **Performance-minded** — route-level code-splitting keeps the landing page's JS to
  ~55 KB gzipped; the Supabase SDK is lazy-loaded.

## Stack

- **React 18** + **Vite 6** + **React Router 6**
- **Tailwind CSS v4** (CSS-first `@theme` config — brand tokens in `src/index.css`)
- **Framer Motion** for scroll reveals, the score-gauge climb, and number tickers
- **Supabase** (auth + Postgres) — see `supabase/schema.sql`
- Fonts: **Inter** (UI/body) + **DM Serif Display** (display headlines)

> Built with the help of Claude Code. App data shown in screenshots is illustrative;
> all external statistics in the UI are placeholders pending real sourcing.

## Routes

| Path | What |
|------|------|
| `/` | Marketing landing page (12 sections) |
| `/demo` | Campus / career-center "Book a Demo" lead form (saves to Supabase `leads`) |
| `/signup`, `/signin` | Auth — email + password (Supabase, or mock without keys) |
| `/app` | Dashboard overview (protected) |
| `/app/scan` | ATS X-Ray scan: upload → gauge + keyword heatmap + diff + ranked fixes |
| `/app/resumes` | Saved resumes (real CRUD → Supabase Postgres) |
| `/app/skills` | Skill-Gap Radar |
| `/app/interview` | Mock Interview Console with STAR feedback |
| `/app/tracker` | Application tracker (real CRUD → Supabase Postgres) |
| `/app/settings` | Profile, appearance (theme), and account |

## Theming (light/dark)

The **app** (dashboard + auth) supports light/dark via `src/theme/` — system-preference
default, persisted, toggle in the dashboard topbar (and Settings). It uses semantic CSS
tokens (`bg-surface`, `text-content`, `text-muted`, `border-border`, `bg-canvas`) that
swap under `html.dark` in `src/index.css`. The marketing landing keeps its bespoke
light + brand-gradient design.

## Deploy

Static Vite SPA → `dist/`. SPA routing is preconfigured (`vercel.json`, `public/_redirects`).
See [`docs/DEPLOY.md`](docs/DEPLOY.md) for a ~10-minute Vercel/Netlify walkthrough.

## Database

Schema lives in [`supabase/schema.sql`](supabase/schema.sql) — tables for `profiles`,
`resumes`, `job_descriptions`, `scans`, `applications`, all protected by Row Level
Security (each user sees only their own rows), plus a trigger that auto-creates a
profile on sign-up.

**Run it once:** Supabase dashboard → **SQL Editor** → paste the whole file → **Run**.
(Re-run it any time the schema changes — it's idempotent. The `leads` table for the
demo form was added after the first version, so re-run if your `leads` inserts fail.)

The data layer is in `src/lib/db.js`; `src/dashboard/useApplications.js` is the React
hook the Tracker + Overview use. When Supabase isn't configured (or before you run the
schema) the app falls back to the mock dataset in `dashboard/data.js`, so it always
renders.

## Auth

Real **Supabase Auth** (email + password) wired in `src/auth/`. The Supabase client
(`src/lib/supabase.js`) is created from env vars and the SDK is lazy-loaded, so the
landing page never ships it. `RequireAuth` guards the `/app/*` routes.

Without `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`, the app falls back to a
**mock** localStorage session so it still runs end-to-end with no backend (the auth
pages show a "Demo mode" note).

➡️ **To enable real accounts, follow [`docs/AUTH_SETUP.md`](docs/AUTH_SETUP.md)** —
create a Supabase project and paste two keys into `.env.local`. ~3 minutes, no OAuth
apps. (GitHub/Google can be added later — see the appendix in that doc.)

Dashboard data is still mocked in `src/dashboard/data.js` (next step: real API).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Layout

- `src/pages/LandingPage.jsx` — composes the 12 landing sections from `src/components/`:
  `Nav · Hero · ProblemGrid · Solution · Features · CallbackCalculator · SocialProof ·
  Pricing · PrivacyCompat · DemoVideo · FinalCTA · Footer`
- `src/auth/` — `AuthContext`, `RequireAuth`, `AuthLayout`, `SignUp`, `SignIn`, `Field`
- `src/dashboard/` — `DashboardLayout` (sidebar + topbar shell), `widgets.jsx`, `data.js`,
  and `pages/` (`Overview`, `Scan`, `Skills`, `Interview`, `Tracker`)
- Shared primitives (Button, Badge, Reveal, NumberTicker, ScoreGauge, Logo, icons) in
  `src/components/shared/`. `Button` accepts a `to` prop to render a router `<Link>`.

## Design tokens

The brand gradient, color palette, type scale, and easing curves are defined as
Tailwind v4 theme variables in `src/index.css`. Use `bg-brand-gradient` /
`text-brand-gradient` utilities for the signature "midnight → gold" brand moments.

## Notes / TODO before launch

- **All statistics are placeholders.** Per the PRD's evidence-first voice, every
  external number must ship with a real, linkable source. Search for "placeholder" /
  "pending sourcing" / "illustrative" before going live.
- The Callback-Boost Calculator multipliers in `CallbackCalculator.jsx` are the PRD's
  illustrative model — calibrate against real cohort data before launch.
- Hero product preview, before/after, and feature visuals are CSS/SVG mockups; swap in
  real product screenshots when available.
- **Auth is real (Supabase) once configured** — see [`docs/AUTH_SETUP.md`](docs/AUTH_SETUP.md).
  Until then it runs in mock mode.
- **Applications persist to Supabase Postgres** (Tracker + Overview) once you run
  `supabase/schema.sql`. Scans/skills/interview are still illustrative — they become
  real with the AI coaching engine (next step) writing into the `scans` table.
- A full DaisyUI light/dark theme toggle is specced but not yet wired; the app
  currently ships the light theme with dark brand surfaces.
