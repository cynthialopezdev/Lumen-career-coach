import { motion } from 'framer-motion'
import { Check, X, Bolt } from '../components/shared/icons.jsx'

/* Reusable radial match-score dial (the dashboard's ATS X-Ray gauge). */
export function RadialScore({ value, from = 0, size = 200, label = 'Match score' }) {
  const stroke = 14
  const r = (size - stroke) / 2 - 6
  const C = 2 * Math.PI * r
  const dash = C * 0.75 // 270° arc
  const progress = (value / 100) * dash
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full -rotate-[135deg]">
        <defs>
          <linearGradient id={`g${size}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2F6BFF" />
            <stop offset="0.5" stopColor="#14B8C4" />
            <stop offset="1" stopColor="#FCD34D" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${C}`}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#g${size})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${C}`}
          initial={{ strokeDashoffset: dash - (from / 100) * dash }}
          animate={{ strokeDashoffset: dash - progress }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ strokeDasharray: `${dash} ${C}` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="tabular font-serif leading-none text-content" style={{ fontSize: size * 0.26 }}>
          {value}
          <span className="text-muted" style={{ fontSize: size * 0.12 }}>%</span>
        </span>
        <span className="mt-1 text-xs font-medium uppercase tracking-wider text-muted">
          {label}
        </span>
      </div>
    </div>
  )
}

export function StatCard({ icon: Icon, label, value, sub, accent = 'signal' }) {
  const tones = {
    signal: 'bg-signal/10 text-signal',
    teal: 'bg-teal/15 text-teal',
    success: 'bg-success/10 text-success',
    amber: 'bg-amber/15 text-[#b45309]',
  }
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tones[accent]}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div className="tabular mt-3 font-serif text-3xl text-content">{value}</div>
      {sub && <div className="mt-1 text-xs text-muted">{sub}</div>}
    </div>
  )
}

export function Sparkline({ points, height = 56 }) {
  const max = Math.max(...points)
  const min = Math.min(...points)
  const span = max - min || 1
  const w = 100
  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w
    const y = height - ((p - min) / span) * (height - 8) - 4
    return [x, y]
  })
  const path = coords.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
  const area = `${path} L${w},${height} L0,${height} Z`
  return (
    <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="h-14 w-full">
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2F6BFF" stopOpacity="0.25" />
          <stop offset="1" stopColor="#2F6BFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#spark)" />
      <path d={path} fill="none" stroke="#2F6BFF" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function chipStyles(state) {
  if (state === 'hit') return 'bg-success/10 text-success border-success/25'
  if (state === 'partial') return 'bg-warning/10 text-[#b45309] border-warning/30'
  return 'bg-error/10 text-error border-error/25'
}

export function ChipIcon({ state }) {
  if (state === 'hit') return <Check className="h-3.5 w-3.5" />
  if (state === 'partial') return <Bolt className="h-3.5 w-3.5" />
  return <X className="h-3.5 w-3.5" />
}

export function StatusPill({ status }) {
  const map = {
    Offer: 'bg-success/10 text-success',
    Interview: 'bg-signal/10 text-signal',
    Screening: 'bg-amber/15 text-[#b45309]',
    Applied: 'bg-slate/10 text-muted',
  }
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${map[status] || 'bg-slate/10 text-muted'}`}>
      {status}
    </span>
  )
}
