/**
 * Supabase client — lazily loaded.
 * ----------------------------------------------------------------------------
 * Credentials come from Vite env vars (see .env.example):
 *   VITE_SUPABASE_URL       — your project URL
 *   VITE_SUPABASE_ANON_KEY  — the public anon key (safe to ship to the browser)
 *
 * The OAuth client *secret* never lives here — it stays inside Supabase, which
 * runs the server side of the OAuth Authorization Code flow for us.
 *
 * `isSupabaseConfigured` is a cheap env check (no SDK loaded). `getSupabase()`
 * dynamically imports @supabase/supabase-js the first time it's needed, so the
 * landing page never ships the SDK. When env vars are absent it resolves to
 * null and the app falls back to the mock auth layer in AuthContext.
 * ----------------------------------------------------------------------------
 */
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(url && anonKey)

let clientPromise = null

export function getSupabase() {
  if (!isSupabaseConfigured) return Promise.resolve(null)
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(url, anonKey, {
        auth: {
          flowType: 'pkce',
          detectSessionInUrl: true,
          persistSession: true,
          autoRefreshToken: true,
        },
      }),
    )
  }
  return clientPromise
}

if (!isSupabaseConfigured && import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.warn(
    '[Lumen] Supabase env vars not set — using MOCK auth. ' +
      'Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local to enable real OAuth.',
  )
}
