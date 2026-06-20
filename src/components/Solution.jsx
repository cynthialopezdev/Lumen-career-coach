import Reveal from './shared/Reveal.jsx'
import NumberTicker from './shared/NumberTicker.jsx'
import { X, Check, ArrowRight } from './shared/icons.jsx'

function ResumeMock({ variant }) {
  const broken = variant === 'before'
  return (
    <div
      className={`relative overflow-hidden rounded-xl border p-4 ${
        broken ? 'border-error/20 bg-error/[0.03]' : 'border-success/25 bg-success/[0.04]'
      }`}
    >
      {/* simulated resume lines, two-column (broken) vs single-column (fixed) */}
      <div className={broken ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
        {Array.from({ length: broken ? 8 : 5 }).map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full ${
              broken
                ? i % 3 === 0
                  ? 'bg-error/40'
                  : 'bg-slate/25'
                : 'bg-slate/30'
            }`}
            style={{ width: broken ? `${60 + (i % 4) * 10}%` : `${75 + (i % 3) * 8}%` }}
          />
        ))}
      </div>
      {!broken && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {['React', 'Docker', 'CI/CD', 'PostgreSQL'].map((k) => (
            <span
              key={k}
              className="rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-medium text-success"
            >
              {k}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Solution() {
  return (
    <section id="how-it-works" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1100px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-[2.9rem]">
            Finally See Exactly What&apos;s Wrong — and Exactly How to Fix It.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center">
          <Reveal className="space-y-5 text-[17px] leading-relaxed text-slate">
            <p>
              The job hunt isn&apos;t broken because you&apos;re not good enough.
              It&apos;s broken because <span className="font-medium text-ink">no one ever
              showed you what the machines and recruiters actually see.</span>
            </p>
            <p>
              Lumen turns silence into signal — scanning your resume against a real
              job description and pointing at the exact fracture, the way an X-ray
              finally does.
            </p>
            <p>
              Then it coaches you, rep by rep, until the answer that used to make you
              freeze becomes one you can <span className="font-medium text-ink">just
              deliver.</span>
            </p>

            <div className="rounded-2xl border border-signal/20 bg-signal/[0.04] p-5">
              <p className="text-[15px] leading-relaxed text-ink">
                <span className="font-semibold text-signal">Unlike generic resume
                templates,</span> Lumen tells you the four specific things to fix,
                ranked — then proves it worked by re-scoring you.
              </p>
            </div>
          </Reveal>

          {/* Before -> After transformation */}
          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-black/5 bg-mist/60 p-5 shadow-sm sm:p-6">
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                {/* before */}
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-error">
                    <X className="h-3.5 w-3.5" /> BEFORE
                  </div>
                  <ResumeMock variant="before" />
                  <div className="mt-3 text-center">
                    <span className="tabular font-serif text-3xl text-error">41%</span>
                    <p className="text-xs text-slate">ATS shredded it</p>
                  </div>
                </div>

                <ArrowRight className="h-6 w-6 text-signal" />

                {/* after */}
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-success">
                    <Check className="h-3.5 w-3.5" /> AFTER
                  </div>
                  <ResumeMock variant="after" />
                  <div className="mt-3 text-center">
                    <span className="tabular font-serif text-3xl text-success">
                      <NumberTicker value={89} from={41} suffix="%" />
                    </span>
                    <p className="text-xs text-slate">Keyword-aligned</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
