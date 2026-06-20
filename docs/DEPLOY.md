# Deploying Lumen

Lumen is a static Vite SPA — it builds to `dist/` and can be hosted anywhere. These
steps use **Vercel** (free, simplest), with Netlify notes alongside. ~10 minutes.

## Before you deploy

- Make sure `npm run build` succeeds locally.
- Have your Supabase keys handy (the same two from `.env.local`).
- SPA routing is already configured: `vercel.json` (Vercel) and `public/_redirects`
  (Netlify) rewrite every path to `index.html` so deep links like `/app/scan` work.

## Deploy to Vercel

1. Push this repo to GitHub (see "Putting it on GitHub" below if it isn't yet).
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Vercel auto-detects Vite. Confirm:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Root directory:** `lumen-landing` (since the app lives in that subfolder)
4. Under **Environment Variables**, add (same values as `.env.local`):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. **Deploy.** You'll get a `https://your-app.vercel.app` URL.

### Netlify instead
Same idea: New site from Git → base directory `lumen-landing`, build `npm run build`,
publish `dist`, add the two env vars. The `_redirects` file handles routing.

## One Supabase setting for production

So confirmation emails return users to your live site (not localhost):

> Supabase → **Authentication → URL Configuration**
> - **Site URL:** `https://your-app.vercel.app`
> - **Redirect URLs:** add `https://your-app.vercel.app/app`

## Putting it on GitHub (if needed)

```bash
cd lumen-landing
git init
git add -A
git commit -m "Lumen web app"
# create an empty repo on github.com, then:
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

`.env.local` is gitignored, so your keys won't be committed — you add them in the host's
dashboard instead.

## After deploy — checklist

- [ ] Landing page loads at the root URL
- [ ] Deep link works (visit `https://your-app.vercel.app/demo` directly — should not 404)
- [ ] Sign up / sign in works (confirmation email links point at your live domain)
- [ ] Dashboard loads after sign-in
- [ ] Re-run `supabase/schema.sql` if you haven't, so Tracker/Resumes/leads persist
