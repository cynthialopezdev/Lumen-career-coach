import { useEffect, useState } from 'react'
import { isSupabaseConfigured } from '../../lib/supabase.js'
import { listResumes, addResume, deleteResume } from '../../lib/db.js'
import { Doc, Plus, Trash, X, Upload } from '../../components/shared/icons.jsx'

const MOCK = [
  { id: 'm1', title: 'SWE Resume — 2026', content: '', date: 'Jun 12' },
  { id: 'm2', title: 'Frontend-focused variant', content: '', date: 'Jun 8' },
]

const input =
  'w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-content outline-none focus:border-signal'

function AddForm({ onAdd, onClose }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')

  async function submit(e) {
    e.preventDefault()
    if (!title.trim()) return setErr('Give your resume a title.')
    setSaving(true)
    setErr('')
    try {
      await onAdd({ title: title.trim(), content })
      onClose()
    } catch (e2) {
      setErr(e2.message || 'Could not save.')
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-content">Add a resume</h3>
        <button type="button" onClick={onClose} aria-label="Close" className="text-muted hover:text-content">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="space-y-3">
        <input className={input} placeholder="Title (e.g. SWE Resume — 2026)" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
        <textarea
          className={`${input} resize-none`}
          rows={6}
          placeholder="Paste your resume text here…"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="button" className="inline-flex items-center gap-1.5 text-xs font-medium text-signal hover:underline">
          <Upload className="h-3.5 w-3.5" /> or upload PDF / DOCX
        </button>
      </div>
      {err && <p className="mt-3 text-sm text-error">{err}</p>}
      <div className="mt-4 flex gap-2">
        <button type="submit" disabled={saving} className="rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2257d6] disabled:opacity-60">
          {saving ? 'Saving…' : 'Save resume'}
        </button>
        <button type="button" onClick={onClose} className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted hover:bg-canvas">
          Cancel
        </button>
      </div>
    </form>
  )
}

export default function Resumes() {
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [adding, setAdding] = useState(false)

  async function reload() {
    if (!isSupabaseConfigured) {
      setResumes(MOCK)
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    try {
      setResumes(await listResumes())
    } catch (e) {
      setError(
        /relation .* does not exist|table/i.test(e.message || '')
          ? 'Tables not found — run supabase/schema.sql in the Supabase SQL Editor.'
          : e.message || 'Could not load resumes.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    reload()
  }, [])

  async function add(r) {
    if (!isSupabaseConfigured) {
      setResumes((p) => [{ id: crypto.randomUUID(), date: 'Today', ...r }, ...p])
      return
    }
    const created = await addResume(r)
    setResumes((p) => [created, ...p])
  }

  async function remove(id) {
    if (isSupabaseConfigured) await deleteResume(id)
    setResumes((p) => p.filter((r) => r.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <p className="max-w-2xl text-sm text-muted">
          Save the resumes you send out. Your next scan reads from one of these — and the
          AI coaching engine will too.
          {!isSupabaseConfigured && (
            <span className="mt-1 block text-xs text-muted/70">
              Demo data — connect Supabase + run the schema to save real resumes.
            </span>
          )}
        </p>
        <button
          onClick={() => setAdding((v) => !v)}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-signal px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2257d6]"
        >
          <Plus className="h-4 w-4" /> Add resume
        </button>
      </div>

      {adding && <AddForm onAdd={add} onClose={() => setAdding(false)} />}

      {error ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-surface px-6 py-12 text-center text-muted shadow-sm">
          <Doc className="h-8 w-8" />
          <p className="max-w-md text-sm">{error}</p>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-canvas border-t-signal" />
        </div>
      ) : resumes.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-6 py-12 text-center text-muted shadow-sm">
          <Doc className="h-8 w-8" />
          <p className="text-sm">No resumes yet. Add the one you&apos;re sending out.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {resumes.map((r) => (
            <div key={r.id} className="group flex items-start justify-between rounded-2xl border border-border bg-surface p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-signal/10 text-signal">
                  <Doc className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-medium text-content">{r.title}</div>
                  <div className="text-xs text-muted">Updated {r.date}</div>
                </div>
              </div>
              <button
                onClick={() => remove(r.id)}
                aria-label={`Delete ${r.title}`}
                className="text-muted/40 transition-colors hover:text-error group-hover:text-muted"
              >
                <Trash className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
