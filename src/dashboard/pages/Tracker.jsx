import { useMemo, useState } from 'react'
import useApplications from '../useApplications.js'
import { StatusPill } from '../widgets.jsx'
import { Doc, Plus, Trash, X } from '../../components/shared/icons.jsx'

const FILTERS = ['All', 'Offer', 'Interview', 'Screening', 'Applied']
const STATUSES = ['Applied', 'Screening', 'Interview', 'Offer']

function matchColor(m) {
  if (m == null) return 'text-muted'
  if (m >= 85) return 'text-success'
  if (m >= 70) return 'text-[#b45309]'
  return 'text-error'
}

const EMPTY_FORM = { company: '', role: '', match: '', status: 'Applied' }

function AddForm({ onAdd, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    if (!form.company.trim()) return setErr('Company is required.')
    setSaving(true)
    setErr('')
    try {
      await onAdd({ ...form, company: form.company.trim(), role: form.role.trim() })
      onClose()
    } catch (e2) {
      setErr(e2.message || 'Could not save.')
      setSaving(false)
    }
  }

  const input =
    'h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-content outline-none focus:border-signal'

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-content">Add an application</h3>
        <button type="button" onClick={onClose} aria-label="Close" className="text-muted hover:text-content">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input className={input} placeholder="Company *" value={form.company} onChange={set('company')} autoFocus />
        <input className={input} placeholder="Role" value={form.role} onChange={set('role')} />
        <input
          className={input}
          type="number"
          min="0"
          max="100"
          placeholder="Match %"
          value={form.match}
          onChange={set('match')}
        />
        <select className={input} value={form.status} onChange={set('status')}>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      {err && <p className="mt-3 text-sm text-error">{err}</p>}
      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2257d6] disabled:opacity-60"
        >
          {saving ? 'Saving…' : 'Save application'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted hover:bg-canvas"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default function Tracker() {
  const { apps, loading, error, add, remove, live } = useApplications()
  const [filter, setFilter] = useState('All')
  const [adding, setAdding] = useState(false)

  const rows = filter === 'All' ? apps : apps.filter((a) => a.status === filter)

  const counts = useMemo(
    () => ({
      total: apps.length,
      interviews: apps.filter((a) => a.status === 'Interview').length,
      offers: apps.filter((a) => a.status === 'Offer').length,
      avg: apps.length
        ? Math.round(
            apps.reduce((s, a) => s + (a.match || 0), 0) /
              apps.filter((a) => a.match != null).length || 0,
          )
        : 0,
    }),
    [apps],
  )

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <p className="max-w-2xl text-sm text-muted">
          Score any posting before you waste an application on it, and track every role in
          one place — so &ldquo;Column C&rdquo; finally has words in it.
          {!live && (
            <span className="mt-1 block text-xs text-muted/70">
              Demo data — connect Supabase + run the schema to save your real applications.
            </span>
          )}
        </p>
        <button
          onClick={() => setAdding((v) => !v)}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-signal px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2257d6]"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>

      {adding && <AddForm onAdd={add} onClose={() => setAdding(false)} />}

      {/* summary */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ['Applications', counts.total],
          ['Interviews', counts.interviews],
          ['Offers', counts.offers],
          ['Avg. match', counts.avg ? `${counts.avg}%` : '—'],
        ].map(([l, v]) => (
          <div key={l} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
            <div className="text-xs text-muted">{l}</div>
            <div className="tabular mt-1 font-serif text-2xl text-content">{v}</div>
          </div>
        ))}
      </div>

      {/* filters */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f
                ? 'bg-signal text-white'
                : 'border border-border bg-surface text-muted hover:bg-canvas'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* table / states */}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        {error ? (
          <div className="flex flex-col items-center gap-2 px-6 py-12 text-center text-muted">
            <Doc className="h-8 w-8" />
            <p className="max-w-md text-sm">{error}</p>
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-mist border-t-signal" />
          </div>
        ) : rows.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-12 text-center text-muted">
            <Doc className="h-8 w-8" />
            <p className="text-sm">
              {apps.length === 0
                ? 'No applications yet. Add your first one to start tracking.'
                : `No applications with status “${filter}”.`}
            </p>
            {apps.length === 0 && (
              <button
                onClick={() => setAdding(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-[#2257d6]"
              >
                <Plus className="h-4 w-4" /> Add application
              </button>
            )}
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3 font-medium">Company</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Match</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="hidden px-5 py-3 font-medium sm:table-cell">Applied</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((a) => (
                <tr key={a.id} className="group transition-colors hover:bg-canvas/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-canvas text-xs font-semibold text-muted">
                        {a.company.slice(0, 2)}
                      </span>
                      <span className="font-medium text-content">{a.company}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted">{a.role || '—'}</td>
                  <td className="px-5 py-4">
                    <span className={`tabular font-semibold ${matchColor(a.match)}`}>
                      {a.match != null ? `${a.match}%` : '—'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <StatusPill status={a.status} />
                  </td>
                  <td className="hidden px-5 py-4 text-muted sm:table-cell">{a.date}</td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => remove(a.id)}
                      aria-label={`Delete ${a.company}`}
                      className="text-muted/40 transition-colors hover:text-error group-hover:text-muted"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
