import { SKILLS } from '../data.js'
import { Bolt, Radar } from '../../components/shared/icons.jsx'

/* Build an N-axis radar chart polygon from a list of 0-100 values. */
function radarPoints(values, cx, cy, radius) {
  const n = values.length
  return values
    .map((v, i) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2
      const r = (v / 100) * radius
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`
    })
    .join(' ')
}

export default function Skills() {
  const cx = 150
  const cy = 150
  const radius = 110
  const n = SKILLS.length

  const youPts = radarPoints(SKILLS.map((s) => s.you), cx, cy, radius)
  const rolePts = radarPoints(SKILLS.map((s) => s.role), cx, cy, radius)

  // gaps where the role needs more than you have, biggest first
  const gaps = SKILLS.map((s) => ({ ...s, gap: s.role - s.you }))
    .filter((s) => s.gap > 0)
    .sort((a, b) => b.gap - a.gap)

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted">
        Your demonstrated skills mapped against what the role actually requires. Close the
        biggest gaps first — not random LeetCode at 1 a.m.
      </p>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* radar */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="mb-2 flex items-center gap-2 font-semibold text-content">
            <Radar className="h-5 w-5 text-teal" /> Skill-Gap Radar
          </h3>
          <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-sm">
            {/* grid rings */}
            {[0.25, 0.5, 0.75, 1].map((f) => (
              <polygon
                key={f}
                points={radarPoints(SKILLS.map(() => 100 * f), cx, cy, radius)}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))}
            {/* axes + labels */}
            {SKILLS.map((s, i) => {
              const angle = (Math.PI * 2 * i) / n - Math.PI / 2
              const x = cx + radius * Math.cos(angle)
              const y = cy + radius * Math.sin(angle)
              const lx = cx + (radius + 22) * Math.cos(angle)
              const ly = cy + (radius + 22) * Math.sin(angle)
              return (
                <g key={s.label}>
                  <line x1={cx} y1={cy} x2={x} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                  <text
                    x={lx}
                    y={ly}
                    fontSize="10"
                    fill="#64748b"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {s.label}
                  </text>
                </g>
              )
            })}
            {/* role requirement */}
            <polygon points={rolePts} fill="rgba(20,184,196,0.12)" stroke="#14B8C4" strokeWidth="2" strokeDasharray="4 3" />
            {/* you */}
            <polygon points={youPts} fill="rgba(47,107,255,0.18)" stroke="#2F6BFF" strokeWidth="2" />
          </svg>
          <div className="mt-3 flex justify-center gap-5 text-xs">
            <span className="flex items-center gap-1.5 text-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-signal" /> You
            </span>
            <span className="flex items-center gap-1.5 text-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-teal" /> Role requires
            </span>
          </div>
        </div>

        {/* prioritized gaps */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="mb-1 font-semibold text-content">Close these first</h3>
          <p className="mb-4 text-xs text-muted">Highest-leverage gaps for this role.</p>
          <div className="space-y-4">
            {gaps.map((s) => (
              <div key={s.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-content">{s.label}</span>
                  <span className="tabular text-xs font-semibold text-[#b45309]">
                    +{s.gap} to target
                  </span>
                </div>
                <div className="relative h-2.5 overflow-hidden rounded-full bg-canvas">
                  <div className="absolute inset-y-0 left-0 rounded-full bg-signal" style={{ width: `${s.you}%` }} />
                  <div
                    className="absolute inset-y-0 w-0.5 bg-teal"
                    style={{ left: `${s.role}%` }}
                    title="Role target"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-amber/10 p-3 text-sm text-[#b45309]">
            <Bolt className="mt-0.5 h-4 w-4 shrink-0" />
            Focus on <b className="mx-1">Systems Design</b> and <b className="mx-1">Testing</b> —
            that&apos;s ~70% of your gap to this role.
          </div>
        </div>
      </div>
    </div>
  )
}
