import Reveal from './shared/Reveal.jsx'
import NumberTicker from './shared/NumberTicker.jsx'
import { Quote, Star, ArrowRight } from './shared/icons.jsx'

const TESTIMONIALS = [
  {
    quote:
      'I went from zero replies to three interviews in two weeks. The keyword heatmap showed me exactly what I was missing.',
    name: 'Priya N.',
    role: 'CS Junior · UC Davis',
    metric: '+3 interviews',
  },
  {
    quote:
      'The mock interview console caught that I never stated the result. Fixed my STAR answers and stopped freezing.',
    name: 'Dev R.',
    role: 'New-grad SWE · Georgia Tech',
    metric: 'First offer',
  },
  {
    quote:
      'Finally understood why I was getting auto-rejected. It was my two-column template the whole time.',
    name: 'Sam O.',
    role: 'Bootcamp grad · Hack Reactor',
    metric: '41% → 86%',
  },
]

const STATS = [
  { value: 48000, suffix: '+', label: 'Resumes scanned' },
  { value: 120000, suffix: '+', label: 'Mock interviews run' },
  { value: 71, suffix: '%', label: 'Reported more callbacks' },
  { value: 3400, suffix: '+', label: 'Offers landed' },
]

export default function SocialProof() {
  return (
    <section className="bg-midnight py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-[2.9rem]">
            Real students. Real callbacks.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            A peer saying &ldquo;this actually worked&rdquo; beats anything we could claim ourselves.
          </p>
        </Reveal>

        {/* primary success story */}
        <Reveal delay={0.05}>
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient font-serif text-3xl text-white">
                  MT
                </div>
                <div>
                  <div className="font-semibold text-white">Marcus Tran</div>
                  <div className="text-sm text-white/55">CS Senior · Cal State</div>
                  <div className="text-sm text-white/55">Target: New-grad SWE</div>
                </div>
              </div>

              <div>
                <Quote className="h-8 w-8 text-amber" />
                <p className="mt-3 text-xl leading-relaxed text-white/90">
                  &ldquo;Application 214 got nothing. Then Lumen showed me the four things
                  breaking my resume — ranked. Three weeks later I had six callbacks and my
                  first offer. The silence finally turned into signal.&rdquo;
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {['41% → 89% Match', '0 → 6 Callbacks in 3 Weeks', 'First Offer Landed'].map(
                    (m) => (
                      <span
                        key={m}
                        className="tabular rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-gold"
                      >
                        {m}
                      </span>
                    ),
                  )}
                </div>
                <a
                  href="#story"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-signal hover:gap-2.5 transition-all"
                >
                  Read the Full Story <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* supporting testimonials */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex gap-0.5 text-amber">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4" />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-white/80">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/50">{t.role}</div>
                  </div>
                  <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-aqua">
                    {t.metric}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* aggregate stats bar */}
        <Reveal delay={0.1}>
          <div className="mt-12 grid grid-cols-2 gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="tabular font-serif text-3xl text-white sm:text-4xl">
                  <NumberTicker value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-sm text-white/55">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <p className="mt-4 text-center text-xs text-white/35">
          Figures shown are illustrative placeholders — populated from real product data at launch.
        </p>
      </div>
    </section>
  )
}
