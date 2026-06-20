import Reveal from './shared/Reveal.jsx'
import { Target, Layers, Radar, Mic, Doc, Check, X, Bolt } from './shared/icons.jsx'

/* ---- small bespoke product mocks for each feature ---- */

function MockXRay() {
  return (
    <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink">Match Score</span>
        <span className="tabular font-serif text-2xl text-signal">89%</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist">
        <div className="h-full w-[89%] rounded-full bg-gradient-to-r from-signal via-teal to-amber" />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
        {[['Hits', '18', 'text-success'], ['Partial', '4', 'text-warning'], ['Missed', '3', 'text-error']].map(
          ([l, n, c]) => (
            <div key={l} className="rounded-lg bg-mist py-2">
              <div className={`tabular text-lg font-bold ${c}`}>{n}</div>
              <div className="text-slate">{l}</div>
            </div>
          ),
        )}
      </div>
    </div>
  )
}

function MockDiff() {
  return (
    <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <div className="mb-2 font-semibold text-slate">Your resume</div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-error/30" />
            <div className="h-2 w-4/5 rounded bg-slate/20" />
            <div className="h-2 w-full rounded bg-error/30" />
            <div className="h-2 w-3/5 rounded bg-slate/20" />
          </div>
        </div>
        <div>
          <div className="mb-2 font-semibold text-slate">Job description</div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-success/30" />
            <div className="h-2 w-5/6 rounded bg-slate/20" />
            <div className="h-2 w-2/3 rounded bg-success/30" />
            <div className="h-2 w-4/5 rounded bg-slate/20" />
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-start gap-2 rounded-lg bg-error/[0.06] p-2.5 text-xs text-error">
        <X className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Two-column layout — the parser can&apos;t read your skills column.
      </div>
    </div>
  )
}

function MockRadar() {
  const pts = '100,30 150,65 132,125 68,125 50,65'
  const inner = '100,55 130,72 120,110 80,110 70,72'
  return (
    <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
      <svg viewBox="0 0 200 150" className="mx-auto h-40 w-full">
        <polygon points={pts} fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
        <polygon points="100,42 140,67 126,118 74,118 60,67" fill="none" stroke="#e2e8f0" strokeWidth="1" />
        <polygon points={inner} fill="rgba(47,107,255,0.15)" stroke="#2F6BFF" strokeWidth="2" />
        {[['Algorithms', 100, 22], ['Systems', 168, 65], ['Frontend', 140, 140], ['Testing', 55, 140], ['APIs', 30, 65]].map(
          ([l, x, y]) => (
            <text key={l} x={x} y={y} fontSize="8" fill="#64748b" textAnchor="middle">
              {l}
            </text>
          ),
        )}
      </svg>
      <div className="mt-1 flex items-center gap-2 rounded-lg bg-amber/10 p-2.5 text-xs text-[#b45309]">
        <Bolt className="h-3.5 w-3.5 shrink-0" />
        Close <b className="mx-1">Systems Design</b> &amp; <b className="ml-1">Testing</b> first.
      </div>
    </div>
  )
}

function MockInterview() {
  return (
    <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-xs text-slate">
        <span className="flex h-2 w-2 rounded-full bg-error" /> Recording • 01:24
      </div>
      <p className="mt-2 text-sm font-medium text-ink">
        &ldquo;Tell me about a time you handled conflicting priorities.&rdquo;
      </p>
      <div className="mt-4 space-y-2">
        {[['Structure (STAR)', 'text-success', 'Strong'], ['Specificity', 'text-warning', 'Add metrics'], ['Result', 'text-success', 'Clear']].map(
          ([l, c, v]) => (
            <div key={l} className="flex items-center justify-between text-xs">
              <span className="text-slate">{l}</span>
              <span className={`font-semibold ${c}`}>{v}</span>
            </div>
          ),
        )}
      </div>
    </div>
  )
}

function MockTracker() {
  const rows = [
    ['Stripe — SWE Intern', '92%', 'text-success'],
    ['Datadog — New Grad', '74%', 'text-warning'],
    ['Figma — Frontend', '58%', 'text-error'],
  ]
  return (
    <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
      <div className="space-y-2">
        {rows.map(([r, s, c]) => (
          <div key={r} className="flex items-center justify-between rounded-lg bg-mist px-3 py-2.5 text-xs">
            <span className="font-medium text-ink">{r}</span>
            <span className={`tabular font-semibold ${c}`}>{s}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-slate">
        <Check className="h-3.5 w-3.5 text-success" /> Column C finally has words in it.
      </div>
    </div>
  )
}

const FEATURES = [
  {
    icon: Target,
    name: 'ATS X-Ray & Match Score',
    body: 'Lumen scans your resume against the exact job description and gives you a single match score — then shows you, keyword by keyword, what the ATS hits, misses, and only half-matches. No more guessing why you got auto-rejected. You see the fracture, then you fix it.',
    metric: 'Average match score lift: 41% → 89%',
    Mock: MockXRay,
  },
  {
    icon: Layers,
    name: 'Resume ↔ JD Diff Viewer',
    body: 'A side-by-side view of your resume against the role, with inline callouts for the formatting that ATS parsers choke on — multi-column layouts, tables, headers buried in graphics. Lumen flags exactly what’s making you invisible and suggests the rewrite.',
    Mock: MockDiff,
  },
  {
    icon: Radar,
    name: 'Skill-Gap Radar',
    body: 'See your skills mapped against what the role actually requires, with the highest-leverage gaps surfaced first. Instead of grinding random LeetCode at 1 a.m., you know precisely which two skills to close before you apply.',
    Mock: MockRadar,
  },
  {
    icon: Mic,
    name: 'Mock Interview Console',
    body: "Practice real behavioral and technical questions with an AI interviewer that doesn't just say “good job.” It scores your answer on structure, specificity, and result using the STAR method — and shows you how to rebuild it. Run it as many times as you need, at midnight, alone, until you stop freezing.",
    Mock: MockInterview,
  },
  {
    icon: Doc,
    name: 'Job-Match Scoring & Tracker',
    body: "Score any posting before you waste an application on it, and track every role in one place — so “Column C” finally has words in it. Lumen tells you where you're a strong match and where you're reaching.",
    Mock: MockTracker,
  },
]

export default function Features() {
  return (
    <section id="features" className="bg-mist/50 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-signal">
            How Lumen works
          </span>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-[2.9rem]">
            Everything you need to turn silence into signal.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20 md:space-y-24">
          {FEATURES.map((f, i) => {
            const reversed = i % 2 === 1
            return (
              <div
                key={f.name}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <Reveal
                  className={reversed ? 'lg:order-2' : ''}
                  y={28}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-signal/10 text-signal">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-ink">{f.name}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-slate">{f.body}</p>
                  {f.metric && (
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-2 text-sm font-semibold text-success">
                      <Bolt className="h-4 w-4" />
                      {f.metric}
                    </div>
                  )}
                </Reveal>

                <Reveal
                  delay={0.1}
                  className={reversed ? 'lg:order-1' : ''}
                >
                  <f.Mock />
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
