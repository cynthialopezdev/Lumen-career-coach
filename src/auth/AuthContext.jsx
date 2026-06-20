import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getSupabase, isSupabaseConfigured } from '../lib/supabase.js'

/**
 * Auth layer.
 * ----------------------------------------------------------------------------
 * Uses real Supabase auth (email/password + GitHub/Google OAuth) when the
 * project is configured via env vars. Falls back to a localStorage MOCK so the
 * app still runs end-to-end without a backend. See src/lib/supabase.js.
 * ----------------------------------------------------------------------------
 */

const AuthContext = createContext(null)
const MOCK_KEY = 'lumen.session'

function nameFromEmail(email = '') {
  const handle = email.split('@')[0].replace(/[._-]+/g, ' ')
  return handle.replace(/\b\w/g, (c) => c.toUpperCase())
}

/** Normalize a Supabase user into the shape the app's UI expects. */
function mapSupabaseUser(u) {
  if (!u) return null
  const meta = u.user_metadata || {}
  return {
    id: u.id,
    email: u.email,
    name: meta.full_name || meta.name || meta.user_name || nameFromEmail(u.email),
    provider: u.app_metadata?.provider || 'email',
    avatar: meta.avatar_url || null,
    plan: 'free',
  }
}

/* The redirect target after an OAuth round-trip. */
const oauthRedirect = () =>
  typeof window !== 'undefined' ? `${window.location.origin}/app` : undefined

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // ----- Restore session on mount + subscribe to changes -----
  useEffect(() => {
    if (isSupabaseConfigured) {
      let active = true
      let subscription
      getSupabase().then((sb) => {
        if (!active) return
        sb.auth.getSession().then(({ data }) => {
          if (!active) return
          setUser(mapSupabaseUser(data.session?.user))
          setLoading(false)
        })
        subscription = sb.auth.onAuthStateChange((_event, session) => {
          setUser(mapSupabaseUser(session?.user))
          setLoading(false)
        }).data.subscription
      })
      return () => {
        active = false
        subscription?.unsubscribe()
      }
    }
    // mock: hydrate from localStorage
    try {
      setUser(JSON.parse(localStorage.getItem(MOCK_KEY)) || null)
    } catch {
      setUser(null)
    }
    setLoading(false)
  }, [])

  const value = useMemo(() => {
    // ---------- Real Supabase implementation ----------
    if (isSupabaseConfigured) {
      return {
        user,
        loading,
        isAuthed: !!user,
        configured: true,
        async signUp({ email, password }) {
          const sb = await getSupabase()
          const { data, error } = await sb.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: oauthRedirect() },
          })
          if (error) throw error
          // If email confirmation is on, there's a user but no session yet.
          return { needsConfirmation: !data.session }
        },
        async signIn({ email, password }) {
          const sb = await getSupabase()
          const { error } = await sb.auth.signInWithPassword({ email, password })
          if (error) throw error
          return { needsConfirmation: false }
        },
        async oauth(provider) {
          const sb = await getSupabase()
          // Full-page redirect to the provider; returns to oauthRedirect() after.
          const { error } = await sb.auth.signInWithOAuth({
            provider,
            options: { redirectTo: oauthRedirect() },
          })
          if (error) throw error
        },
        async signOut() {
          const sb = await getSupabase()
          await sb.auth.signOut()
          setUser(null)
        },
      }
    }

    // ---------- Mock fallback (no backend) ----------
    const persist = (u) => {
      setUser(u)
      if (u) localStorage.setItem(MOCK_KEY, JSON.stringify(u))
      else localStorage.removeItem(MOCK_KEY)
    }
    return {
      user,
      loading,
      isAuthed: !!user,
      configured: false,
      async signUp({ email, name }) {
        await new Promise((r) => setTimeout(r, 500))
        persist({ email, name: name || nameFromEmail(email), provider: 'email', plan: 'free' })
        return { needsConfirmation: false }
      },
      async signIn({ email }) {
        await new Promise((r) => setTimeout(r, 500))
        persist({ email, name: nameFromEmail(email), provider: 'email', plan: 'free' })
        return { needsConfirmation: false }
      },
      async oauth(provider) {
        await new Promise((r) => setTimeout(r, 600))
        persist({
          email: `you@${provider}.com`,
          name: provider === 'github' ? 'Marcus Tran' : 'Marcus T.',
          provider,
          plan: 'free',
        })
      },
      async signOut() {
        persist(null)
      },
    }
  }, [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}
