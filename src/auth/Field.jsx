import { useState } from 'react'
import { Eye } from '../components/shared/icons.jsx'

/** Labeled input with real-time validation + show/hide for passwords. */
export default function Field({
  label,
  type = 'text',
  icon: Icon,
  error,
  value,
  hint,
  ...props
}) {
  const [show, setShow] = useState(false)
  const isPw = type === 'password'
  const inputType = isPw ? (show ? 'text' : 'password') : type

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-content">{label}</span>
      <span className="relative block">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        )}
        <input
          type={inputType}
          value={value}
          aria-invalid={!!error}
          className={`h-12 w-full rounded-lg border bg-surface text-[15px] text-content outline-none transition-colors
            placeholder:text-muted/50 focus:border-signal focus:ring-2 focus:ring-signal/15
            ${Icon ? 'pl-11' : 'pl-4'} ${isPw ? 'pr-11' : 'pr-4'}
            ${error ? 'border-error' : 'border-border'}`}
          {...props}
        />
        {isPw && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-content"
          >
            <Eye className="h-5 w-5" />
          </button>
        )}
      </span>
      {error ? (
        <span className="mt-1.5 block text-xs text-error">{error}</span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs text-muted">{hint}</span>
      ) : null}
    </label>
  )
}
