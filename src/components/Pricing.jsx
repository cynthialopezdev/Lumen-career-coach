import { useState } from 'react'
import Reveal from './shared/Reveal.jsx'
import Button from './shared/Button.jsx'
import { Check, Lock } from './shared/icons.jsx'

const TIERS = [
  {
    name: 'Free',
    tag: 'Starter',
    priceMonthly: 0,
    priceAnnual: 0,
    blurb: 'Everything you need to get your first real score.',
    cta: 'Start Free',
    variant: 'secondary',
    to: '/signup',
    features: [
      '3 resume scans / month',
      'Basic match score',
      '5 mock-interview questions / month',
      'Single saved resume',
    ],
  },
  {
    name: 'Pro',
    tag: 'Most Popular',
    priceMonthly: 18,
    priceAnnual: 12,
    blurb: 'For the active job hunt — unlimited everything.',
    cta: 'Go Pro',
    variant: 'gradient',
    to: '/signup',
    highlight: true,
    features: [
      'Unlimited resume scans',
      'Full Skill-Gap Radar',
      'Unlimited AI mock interviews + STAR feedback',
      'Resume rewrite suggestions',
      'Job-match scoring + application tracker',
    ],
  },
  {
    name: 'Campus',
    tag: 'Career Centers',
    custom: true,
    blurb: 'For universities, bootcamps & career-services teams.',
    cta: 'Talk to Our Team',
    variant: 'secondary',
    to: '/demo',
    features: [
      'Everything in Pro, for a cohort',
      'Bulk seats + admin dashboard',
      'Cohort analytics & SSO',
      'Onboarding support',
      'FERPA-aware data handling',
    ],
  },
]

const FAQ = [
  {
    q: 'Is the free plan really free?',
    a: 'Yes — $0, forever. No credit card to start. You get real resume scans and match scores on the free tier so you can see Lumen work before paying anything.',
  },
  {
    q: "What's the student discount?",
    a: 'Pro is priced under $20/mo, and drops to roughly $12/mo billed annually. Verified students get the lowest pricing — we built this for broke, anxious students on purpose.',
  },
  {
    q: 'Is my resume data private?',
    a: 'Your resume is yours. It’s encrypted in transit and at rest, we never sell your data, and you can delete it instantly, anytime. GDPR & CCPA compliant; FERPA-aware for campus partners.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Anytime, in two clicks. No retention mazes, no “call us to cancel.” You keep access through the end of your billing period.',
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="bg-mist/60 py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-[2.9rem]">
            Student-friendly pricing. A real free tier.
          </h2>
          <p className="mt-4 text-lg text-slate">
            Start free, upgrade only when it&apos;s working. Cancel anytime.
          </p>

          {/* toggle */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                !annual ? 'bg-signal text-white' : 'text-slate'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                annual ? 'bg-signal text-white' : 'text-slate'
              }`}
            >
              Annual
              <span className="ml-1.5 text-xs text-aqua">save 33%</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-3xl p-8 ${
                  t.highlight
                    ? 'border-2 border-transparent bg-white shadow-2xl shadow-signal/20 lg:-translate-y-2 [background:linear-gradient(white,white)_padding-box,linear-gradient(135deg,#2F6BFF,#14B8C4,#FBBF24)_border-box]'
                    : 'border border-black/5 bg-white shadow-sm'
                }`}
              >
                {t.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-4 py-1 text-xs font-semibold text-white shadow-lg">
                    {t.tag}
                  </span>
                )}
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-bold text-ink">{t.name}</h3>
                  {!t.highlight && (
                    <span className="text-xs font-medium uppercase tracking-wide text-slate/60">
                      {t.tag}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-end gap-1">
                  {t.custom ? (
                    <span className="font-serif text-4xl text-ink">Custom</span>
                  ) : (
                    <>
                      <span className="tabular font-serif text-5xl text-ink">
                        ${annual ? t.priceAnnual : t.priceMonthly}
                      </span>
                      <span className="mb-1.5 text-sm text-slate">
                        {t.priceMonthly === 0 ? 'forever' : '/mo'}
                      </span>
                    </>
                  )}
                </div>
                {!t.custom && annual && t.priceMonthly > 0 && (
                  <p className="mt-1 text-xs text-slate">billed annually</p>
                )}

                <p className="mt-3 text-sm text-slate">{t.blurb}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button to={t.to} variant={t.variant} size="md" className="mt-8 w-full">
                  {t.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-slate">
          <Lock className="h-4 w-4" />
          No credit card to start • Cancel anytime • Your data stays private
        </p>

        {/* FAQ */}
        <div className="mx-auto mt-16 max-w-2xl">
          <h3 className="mb-6 text-center text-lg font-semibold text-ink">
            Questions, answered
          </h3>
          <div className="space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-black/5 bg-white px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink">
                  {item.q}
                  <span className="ml-4 text-signal transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
