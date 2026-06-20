# Enabling real auth (Supabase, email + password)

The app uses **Supabase Auth** with email + password. Until you add credentials it
runs in **mock mode** (a fake localStorage session) so it still works locally. Turning
on real accounts takes about **3 minutes** — no OAuth apps, no Google Cloud Console.

---

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project** (the free tier is plenty).
2. When it's ready, open **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon / public key** → `VITE_SUPABASE_ANON_KEY` (this key is public and safe in the browser)

## 2. Add the keys

In the app folder:

```bash
cp .env.example .env.local
```

```ini
VITE_SUPABASE_URL=https://YOUR-REF.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

Restart `npm run dev`. The "Demo mode" note on the auth pages disappears once the keys
are detected. **That's it — real accounts now work.**

## 3. (Optional) Skip the confirmation email during development

By default Supabase emails a confirmation link on sign-up, and the app shows a
"Check your email" screen until the user clicks it. For faster local testing:

> Supabase → **Authentication → Providers → Email** → turn **off** "Confirm email".

Now sign-up logs straight into the dashboard. Turn it back on for production.

---

## How it's wired (for reference)

| File | Role |
|------|------|
| `src/lib/supabase.js` | Lazily creates the client from env vars; `isSupabaseConfigured` gates real-vs-mock. SDK is dynamically imported so the landing page never ships it. |
| `src/auth/AuthContext.jsx` | `signUp` / `signIn` / `signOut`, session restore via `getSession` + `onAuthStateChange`. Falls back to mock when unconfigured. |
| `src/auth/RequireAuth.jsx` | Waits for session restore (spinner), then gates `/app/*`. |

The dashboard already reads the signed-in user (name, email) from `useAuth()`, so
nothing else changes once Supabase is configured.

---

## Adding GitHub / Google later (optional)

Email + password is all you need to ship. If you want social sign-in later, the
`oauth(provider)` method is still in `AuthContext` — you'd:

1. Register a GitHub OAuth app and/or a Google OAuth client, each with the callback
   `https://YOUR-REF.supabase.co/auth/v1/callback`.
2. Paste their Client ID/Secret into Supabase → **Authentication → Providers**.
3. Add buttons that call `oauth('github' | 'google')` and add `<origin>/app` to
   Supabase's allowed redirect URLs.

That OAuth-app registration (especially Google's consent screen) is the slow part —
which is exactly why it's deferred here.
