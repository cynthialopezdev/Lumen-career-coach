import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import AuthLayout from './AuthLayout.jsx'
import Field from './Field.jsx'
import Button from '../components/shared/Button.jsx'
import { Mail, Lock, ScanLine, Check } from '../components/shared/icons.jsx'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function SignUp() {
  const { signUp, configured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const dest = location.state?.from || '/app'

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmSent, setConfirmSent] = useState(false)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
    setFormError('')
  }

  function validate() {
    const er = {}
    if (!emailRe.test(form.email)) er.email = 'Enter a valid email address.'
    if (form.password.length < 8) er.password = 'Use at least 8 characters.'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setFormError('')
    try {
      const { needsConfirmation } = await signUp(form)
      if (needsConfirmation) setConfirmSent(true)
      else navigate(dest, { replace: true })
    } catch (err) {
      setFormError(err.message || 'Could not create your account. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (confirmSent) {
    return (
      <AuthLayout>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-success/15 text-success">
          <Check className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-serif text-3xl text-content">Check your email</h1>
        <p className="mt-2 text-sm text-muted">
          We sent a confirmation link to <b className="text-content">{form.email}</b>. Click it to
          finish creating your account, then come back and sign in.
        </p>
        <Button to="/signin" variant="primary" size="md" className="mt-6 w-full">
          Back to sign in
        </Button>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <h1 className="font-serif text-3xl text-content">Scan your resume free</h1>
      <p className="mt-2 text-sm text-muted">
        Create your account — no credit card, takes 30 seconds.
      </p>

      {formError && (
        <div className="mt-5 rounded-lg border border-error/20 bg-error/5 px-4 py-3 text-sm text-error">
          {formError}
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="mt-7 space-y-4">
        <Field
          label="Email"
          type="email"
          icon={Mail}
          placeholder="you@school.edu"
          autoComplete="email"
          value={form.email}
          onChange={set('email')}
          error={errors.email}
        />
        <Field
          label="Password"
          type="password"
          icon={Lock}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={form.password}
          onChange={set('password')}
          error={errors.password}
          hint={!errors.password ? 'Use 8+ characters with a mix of letters and numbers.' : undefined}
        />

        <Button type="submit" variant="gradient" size="md" className="w-full" disabled={submitting}>
          <ScanLine className="h-4 w-4" />
          {submitting ? 'Creating your account…' : 'Create account & scan'}
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-muted">
        By continuing you agree to our{' '}
        <a href="#terms" className="text-signal hover:underline">Terms</a> and{' '}
        <a href="#privacy" className="text-signal hover:underline">Privacy Policy</a>.
        Your resume stays private.
      </p>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to="/signin" className="font-semibold text-signal hover:underline">
          Sign in
        </Link>
      </p>

      {!configured && (
        <p className="mt-4 text-center text-xs text-muted/60">
          Demo mode — connect Supabase to enable real accounts.
        </p>
      )}
    </AuthLayout>
  )
}
