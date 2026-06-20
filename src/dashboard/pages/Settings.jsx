import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext.jsx'
import { useTheme } from '../../theme/ThemeContext.jsx'
import { isSupabaseConfigured } from '../../lib/supabase.js'
import { getProfile, updateProfile } from '../../lib/db.js'
import { Check, Sun, Moon, Logout } from '../../components/shared/icons.jsx'

function Card({ title, desc, children }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <h2 className="font-semibold text-content">{title}</h2>
      {desc && <p className="mt-1 text-sm text-muted">{desc}</p>}
      <div className="mt-5">{children}</div>
    </section>
  )
}

const input =
  'h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-content outline-none focus:border-signal'

export default function Settings() {
  const { user, signOut, configured } = useAuth()
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState(user?.name || '')
  const [targetRole, setTargetRole] = useState('')
  const [loading, setLoading] = useState(configured)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isSupabaseConfigured) return
    getProfile()
      .then((p) => {
        setFullName(p.full_name || user?.name || '')
        setTargetRole(p.target_role || '')
      })
      .catch((e) => setError(e.message || 'Could not load your profile.'))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function save(e) {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    setError('')
    try {
      if (isSupabaseConfigured) await updateProfile({ fullName, targetRole })
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (e2) {
      setError(e2.message || 'Could not save.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {!configured && (
        <p className="text-xs text-muted">
          Demo mode — connect Supabase to save your profile.
        </p>
      )}

      <Card title="Profile" desc="This helps Lumen tailor your scans and coaching.">
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-content">Full name</label>
            <input
              className={input}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              disabled={loading}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-content">Target role</label>
            <input
              className={input}
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. New-grad Software Engineer"
              disabled={loading}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-content">Email</label>
            <input className={`${input} opacity-60`} value={user?.email || ''} disabled readOnly />
          </div>

          {error && <p className="text-sm text-error">{error}</p>}

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving || loading}
              className="rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2257d6] disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save changes'}
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                <Check className="h-4 w-4" /> Saved
              </span>
            )}
          </div>
        </form>
      </Card>

      <Card title="Appearance" desc="Choose how Lumen looks.">
        <div className="grid grid-cols-2 gap-3">
          {[
            ['light', 'Light', Sun],
            ['dark', 'Dark', Moon],
          ].map(([value, label, Icon]) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                theme === value
                  ? 'border-signal bg-signal/10 text-signal'
                  : 'border-border text-muted hover:bg-canvas'
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </button>
          ))}
        </div>
      </Card>

      <Card title="Account">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-content">
              {user?.plan === 'pro' ? 'Pro plan' : 'Free plan'}
            </div>
            <div className="text-sm text-muted">{user?.email}</div>
          </div>
          <button
            onClick={() => {
              signOut()
              navigate('/')
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-content hover:bg-canvas"
          >
            <Logout className="h-4 w-4" /> Sign out
          </button>
        </div>
      </Card>
    </div>
  )
}
