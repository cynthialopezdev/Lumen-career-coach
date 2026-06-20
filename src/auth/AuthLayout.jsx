import { Link } from 'react-router-dom'
import Logo from '../components/shared/Logo.jsx'
import { Check } from '../components/shared/icons.jsx'

/** Split-screen auth shell: brand-gradient story panel + form. */
export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* brand panel */}
      <div className="relative hidden overflow-hidden bg-midnight lg:block">
        <div className="absolute inset-0 bg-brand-gradient opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/60 via-midnight/30 to-midnight/80" />
        <div className="pointer-events-none absolute -left-24 top-24 h-96 w-96 rounded-full bg-signal/40 blur-[120px]" />
        <div className="pointer-events-none absolute -right-10 bottom-10 h-80 w-80 rounded-full bg-amber/30 blur-[120px]" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/">
            <Logo tone="light" />
          </Link>

          <div>
            <h2 className="font-serif text-4xl leading-tight text-white">
              The lights coming back on for your job search.
            </h2>
            <ul className="mt-8 space-y-3">
              {[
                'Scan your resume against any job description',
                'See exactly what the ATS hits and misses',
                'Practice mock interviews until you stop freezing',
              ].map((b) => (
                <li key={b} className="flex items-center gap-3 text-white/85">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 font-serif text-lg text-white">
              MT
            </div>
            <p className="text-sm text-white/70">
              &ldquo;0 → 6 callbacks in 3 weeks.&rdquo;
              <br />
              <span className="text-white/50">Marcus T. · CS Senior</span>
            </p>
          </div>
        </div>
      </div>

      {/* form panel */}
      <div className="flex items-center justify-center bg-surface px-5 py-12 sm:px-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 inline-block lg:hidden">
            <Logo tone="dark" />
          </Link>
          {children}
        </div>
      </div>
    </div>
  )
}
