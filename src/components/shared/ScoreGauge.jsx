import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, X, Bolt } from './icons.jsx'

/**
 * ATS X-Ray Score Gauge — radial match-score dial that animates from a
 * low number upward, paired with red/amber/green keyword chips.
 * The hero's signature "41% → 89%" moment.
 */

const KEYWORDS = [
  { label: 'React', state: 'hit' },
  { label: 'REST APIs', state: 'hit' },
  { label: 'CI/CD', state: 'miss' },
  { label: 'PostgreSQL', state: 'partial' },
  { label: 'Docker', state: 'miss' },
  { label: 'TypeScript', state: 'hit' },
]

const FIXES = [
  'Convert two-column layout to single-column',
  'Add 3 missing keywords: CI/CD, Docker, Kubernetes',
  'Move "Skills" above the fold for the parser',
  'Quantify 4 bullet points with metrics',
]

function chipStyles(state) {
  switch (state) {
    case 'hit':
      return 'bg-success/10 text-success border-success/25'
    case 'partial':
      return 'bg-warning/10 text-[#b45309] border-warning/30'
    default:
      return 'bg-error/10 text-error border-error/25'
  }
}

function ChipIcon({ state }) {
  if (state === 'hit') return <Check className="h-3.5 w-3.5" />
  if (state === 'partial') return <Bolt className="h-3.5 w-3.5" />
  return <X className="h-3.5 w-3.5" />
}

export default function ScoreGauge() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const target = 89
  const start = 41
  const [score, setScore] = useState(start)

  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const t0 = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      // ease-out
      const eased = 1 - Math.pow(1 - p, 3)
      setScore(Math.round(start + (target - start) * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView])

  const R = 84
  const C = 2 * Math.PI * R
  const dash = C * 0.75 // 270° arc
  const progress = ((score - 0) / 100) * dash

  return (
    <div
      ref={ref}
      className="relative w-full rounded-[1.25rem] border border-white/10 bg-[#0d1840]/80 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7"
    >
      {/* top bar — Scanning… status with traveling border-beam dot */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-aqua" />
          </span>
          <span className="text-sm font-medium text-white/80">
            {score < target ? 'Scanning your resume…' : 'Scan complete'}
          </span>
        </div>
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-white/50">
          ATS X-Ray
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-[180px_1fr] sm:items-center">
        {/* radial gauge */}
        <div className="relative mx-auto h-[200px] w-[200px]">
          <svg viewBox="0 0 200 200" className="h-full w-full -rotate-[135deg]">
            <defs>
              <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2F6BFF" />
                <stop offset="0.5" stopColor="#14B8C4" />
                <stop offset="1" stopColor="#FCD34D" />
              </linearGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${C}`}
            />
            <motion.circle
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke="url(#gaugeGrad)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${progress} ${C}`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="tabular font-serif text-[3.25rem] leading-none text-white">
              {score}
              <span className="text-2xl text-white/60">%</span>
            </span>
            <span className="mt-1 text-xs font-medium uppercase tracking-wider text-white/50">
              Match score
            </span>
          </div>
        </div>

        {/* keyword heatmap chips */}
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/40">
            Keyword match
          </p>
          <div className="flex flex-wrap gap-2">
            {KEYWORDS.map((k) => (
              <span
                key={k.label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${chipStyles(
                  k.state,
                )}`}
              >
                <ChipIcon state={k.state} />
                {k.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* "4 things to fix" list */}
      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
          <Bolt className="h-4 w-4 text-amber" />4 things to fix, ranked
        </p>
        <ul className="space-y-2">
          {FIXES.map((fix, i) => (
            <li key={fix} className="flex items-start gap-2.5 text-sm text-white/70">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal/20 text-[11px] font-semibold text-signal">
                {i + 1}
              </span>
              {fix}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
