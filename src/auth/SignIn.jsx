import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import AuthLayout from './AuthLayout.jsx'
import Field from './Field.jsx'
import Button from '../components/shared/Button.jsx'
import { Mail, Lock } from '../components/shared/icons.jsx'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function SignIn() {
  const { signIn, configured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const dest = location.state?.from || '/app'

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
    setFormError('')
  }

  function validate() {
    const er = {}
    if (!emailRe.test(form.email)) er.email = 'Enter a valid email address.'
    if (!form.password) er.password = 'Enter your password.'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setFormError('')
    try {
      await signIn(form)
      navigate(dest, { replace: true })
    } catch (err) {
      setFormError(err.message || 'Could not sign you in. Check your email and password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <h1 className="font-serif text-3xl text-content">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">Pick up right where you left off.</p>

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
          placeholder="Your password"
          autoComplete="current-password"
          value={form.password}
          onChange={set('password')}
          error={errors.password}
        />
        <div className="flex justify-end">
          <a href="#reset" className="text-sm text-signal hover:underline">
            Forgot password?
          </a>
        </div>

        <Button type="submit" variant="primary" size="md" className="w-full" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        New to Lumen?{' '}
        <Link to="/signup" className="font-semibold text-signal hover:underline">
          Scan your resume free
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
