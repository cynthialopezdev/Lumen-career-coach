import { useState } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import Badge from '../components/shared/Badge.jsx'
import { isSupabaseConfigured } from '../lib/supabase.js'
import { submitLead } from '../lib/db.js'
import { Sparkles, Check, Shield, ArrowRight } from '../components/shared/icons.jsx'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const COHORTS = ['Under 100', '100–500', '500–2,000', '2,000+']

const field =
  'h-12 w-full rounded-lg border border-black/10 bg-white px-4 text-[15px] text-ink outline-none focus:border-signal focus:ring-2 focus:ring-signal/15'

const PERKS = [
  'Bulk seats + admin dashboard',
  'Cohort analytics & SSO',
  'Onboarding support for your team',
  'FERPA-aware data handling',
]

export default function DemoForm() {
  const [form, setForm] = useState({
    name: '',
    workEmail: '',
    institution: '',
    role: '',
    cohortSize: '',
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const set = (k) => (e) => {
    const v = k === 'consent' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((er) => ({ ...er, [k]: undefined }))
    setFormError('')
  }

  function validate() {
    const er = {}
    if (!form.name.trim()) er.name = 'Your name is required.'
    if (!emailRe.test(form.workEmail)) er.workEmail = 'Enter a valid work email.'
    if (!form.institution.trim()) er.institution = 'Institution is required.'
    if (!form.consent) er.consent = 'Please agree to be contacted.'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setFormError('')
    try {
      if (isSupabaseConfigured) await submitLead(form)
      else await new Promise((r) => setTimeout(r, 500))
      setDone(true)
    } catch (err) {
      setFormError(
        /relation .* does not exist|table/i.test(err.message || '')
          ? 'Tables not found — run supabase/schema.sql in the Supabase SQL Editor.'
          : err.message || 'Something went wrong. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Nav />
      <main className="bg-mist/60">
        {/* header band */}
        <section className="relative isolate overflow-hidden bg-midnight">
          <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-90" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/70 via-midnight/40 to-midnight/80" />
          <div className="mx-auto max-w-[900px] px-5 pb-14 pt-32 text-center md:px-8">
            <Badge icon={Sparkles} tone="light">
              For universities, bootcamps &amp; career centers
            </Badge>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-white sm:text-5xl">
              Bring Lumen to your whole cohort.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">
              Give every student the X-ray on their resume and unlimited mock interviews —
              with the admin tools and analytics your career-services team needs.
            </p>
          </div>
        </section>

        {/* form + perks */}
        <section className="mx-auto -mt-8 max-w-[1000px] px-5 pb-24 md:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
            <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-xl shadow-slate/5 sm:p-8">
              {done ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
                    <Check className="h-7 w-7" />
                  </div>
                  <h2 className="mt-5 font-serif text-2xl text-ink">Thanks, {form.name.split(' ')[0]} 👋</h2>
                  <p className="mx-auto mt-2 max-w-md text-slate">
                    We&apos;ve got your request for <b className="text-ink">{form.institution}</b>.
                    Our team will reach out at <b className="text-ink">{form.workEmail}</b> within
                    one business day to set up your demo.
                  </p>
                  <Link
                    to="/"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-signal hover:gap-2.5 transition-all"
                  >
                    Back to home <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-2xl text-ink">Book a demo</h2>
                  <p className="mt-1 text-sm text-slate">
                    Tell us about your program — no commitment, just a conversation.
                  </p>

                  {formError && (
                    <div className="mt-5 rounded-lg border border-error/20 bg-error/5 px-4 py-3 text-sm text-error">
                      {formError}
                    </div>
                  )}

                  <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input label="Name *" value={form.name} onChange={set('name')} error={errors.name} placeholder="Jordan Lee" />
                      <Input label="Work email *" type="email" value={form.workEmail} onChange={set('workEmail')} error={errors.workEmail} placeholder="you@university.edu" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input label="Institution *" value={form.institution} onChange={set('institution')} error={errors.institution} placeholder="State University" />
                      <Input label="Your role" value={form.role} onChange={set('role')} placeholder="Career Services Director" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-ink">Cohort size</label>
                      <select className={field} value={form.cohortSize} onChange={set('cohortSize')}>
                        <option value="">Select a range…</option>
                        {COHORTS.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-ink">Message (optional)</label>
                      <textarea
                        className={`${field} h-auto resize-none py-3`}
                        rows={3}
                        value={form.message}
                        onChange={set('message')}
                        placeholder="What are you hoping to solve for your students?"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-sm text-slate">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={set('consent')}
                        className="mt-0.5 h-4 w-4 rounded border-black/20 text-signal focus:ring-signal"
                      />
                      <span>
                        I agree to be contacted about Lumen and accept the{' '}
                        <a href="#privacy" className="text-signal hover:underline">Privacy Policy</a>.
                      </span>
                    </label>
                    {errors.consent && <p className="-mt-2 text-xs text-error">{errors.consent}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-gradient px-6 py-3.5 font-semibold text-white shadow-lg shadow-signal/25 transition-transform active:scale-[0.98] disabled:opacity-60"
                    >
                      {submitting ? 'Sending…' : 'Request my demo'}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* perks panel */}
            <aside className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="font-semibold text-ink">What campus partners get</h3>
              <ul className="mt-4 space-y-3">
                {PERKS.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-start gap-2 rounded-xl bg-signal/[0.05] p-3 text-xs text-slate">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                Student data stays private and FERPA-aware. We never sell it.
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function Input({ label, error, ...props }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      <input
        className={`h-12 w-full rounded-lg border bg-white px-4 text-[15px] text-ink outline-none focus:border-signal focus:ring-2 focus:ring-signal/15 ${
          error ? 'border-error' : 'border-black/10'
        }`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-error">{error}</p>}
    </div>
  )
}
