import Reveal from './shared/Reveal.jsx'
import { Upload, Shield, Check, ArrowRight } from './shared/icons.jsx'

const ATS = ['Greenhouse', 'Lever', 'Workday', 'iCIMS', 'Taleo']
const IMPORTS = ['Upload PDF / DOCX', 'Paste text', 'Import from LinkedIn', 'Pull from Google Drive']
const PRIVACY = [
  'Encrypted in transit and at rest',
  'We never sell your data',
  'Delete your data anytime, instantly',
  'GDPR & CCPA compliant; FERPA-aware for campuses',
]

export default function PrivacyCompat() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1100px] gap-10 px-5 md:px-8 lg:grid-cols-2">
        {/* compatibility */}
        <Reveal>
          <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-mist/50 p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/15 text-teal">
              <Upload className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-ink">
              Works With How You Already Job Hunt
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {IMPORTS.map((o) => (
                <div
                  key={o}
                  className="flex items-center gap-2 rounded-lg border border-black/5 bg-white px-3 py-2.5 text-sm text-ink"
                >
                  <Check className="h-4 w-4 shrink-0 text-success" />
                  {o}
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm font-medium text-slate">
              Tested against the systems employers actually screen with:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ATS.map((a) => (
                <span
                  key={a}
                  className="rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm font-medium text-slate transition-colors hover:border-signal/30 hover:text-ink"
                >
                  {a}
                </span>
              ))}
            </div>
            <a
              href="#formats"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-signal hover:gap-2.5 transition-all"
            >
              See Supported Formats <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        {/* privacy */}
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col rounded-3xl border border-signal/15 bg-gradient-to-br from-signal/[0.04] to-teal/[0.04] p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal/15 text-signal">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-ink">
              Your Resume Is Yours. Period.
            </h3>
            <ul className="mt-5 flex-1 space-y-3">
              {PRIVACY.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[15px] text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href="#privacy"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-signal hover:gap-2.5 transition-all"
            >
              Read our Privacy Commitment <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
