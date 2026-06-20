import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext.jsx'
import { RadialScore, StatCard, Sparkline, StatusPill } from '../widgets.jsx'
import { SCORE_TREND } from '../data.js'
import useApplications from '../useApplications.js'
import { ScanLine, Radar, Mic, Doc, Target, ArrowRight, Bolt } from '../../components/shared/icons.jsx'

const QUICK = [
  { to: '/app/scan', icon: ScanLine, label: 'Scan a resume', tone: 'bg-signal/10 text-signal' },
  { to: '/app/skills', icon: Radar, label: 'Check skill gaps', tone: 'bg-teal/15 text-teal' },
  { to: '/app/interview', icon: Mic, label: 'Practice interview', tone: 'bg-amber/15 text-[#b45309]' },
  { to: '/app/tracker', icon: Doc, label: 'Track applications', tone: 'bg-success/10 text-success' },
]

export default function Overview() {
  const { user } = useAuth()
  const { apps, loading } = useApplications()
  const firstName = (user?.name || 'there').split(' ')[0]

  const interviews = apps.filter((a) => a.status === 'Interview' || a.status === 'Offer').length
  const recent = apps.slice(0, 4)

  return (
    <div className="space-y-6">
      {/* greeting */}
      <div>
        <h2 className="font-serif text-2xl text-content">Welcome back, {firstName} 👋</h2>
        <p className="mt-1 text-sm text-muted">
          Your latest scan climbed to <b className="text-content">89%</b>. Two fixes left to hit your target.
        </p>
      </div>

      {/* stat row */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Target} label="Current match score" value="89%" sub="+48 since first scan" accent="signal" />
        <StatCard
          icon={Doc}
          label="Applications tracked"
          value={loading ? '—' : apps.length}
          sub={`${interviews} interview${interviews === 1 ? '' : 's'} booked`}
          accent="teal"
        />
        <StatCard icon={Mic} label="Mock interviews" value="12" sub="STAR score avg 7.8/10" accent="amber" />
        <StatCard icon={Bolt} label="Scans used" value="2 / 3" sub="Resets in 11 days" accent="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* score gauge + trend */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-content">Latest scan</h3>
            <Link
              to="/app/scan"
              className="inline-flex items-center gap-1 text-sm font-semibold text-signal hover:gap-1.5"
            >
              View report <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-4 grid items-center gap-6 sm:grid-cols-[200px_1fr]">
            <div className="mx-auto">
              <RadialScore value={89} from={41} />
            </div>
            <div>
              <div className="text-sm text-muted">Score trend over 7 scans</div>
              <Sparkline points={SCORE_TREND} />
              <div className="mt-2 flex items-center justify-between text-xs text-muted">
                <span>41%</span>
                <span className="font-semibold text-success">+48 pts</span>
                <span>89%</span>
              </div>
              <div className="mt-4 rounded-xl bg-canvas p-3 text-sm text-content">
                <b>Stripe — SWE Intern</b> · last scanned today
              </div>
            </div>
          </div>
        </div>

        {/* quick actions */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="font-semibold text-content">Quick actions</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {QUICK.map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="flex flex-col gap-3 rounded-xl border border-border bg-canvas/50 p-4 transition-colors hover:border-signal/30 hover:bg-surface"
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${q.tone}`}>
                  <q.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-content">{q.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* recent applications */}
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-content">Recent applications</h3>
          <Link
            to="/app/tracker"
            className="inline-flex items-center gap-1 text-sm font-semibold text-signal hover:gap-1.5"
          >
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-4 divide-y divide-border">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-mist border-t-signal" />
            </div>
          ) : recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">
              No applications yet —{' '}
              <Link to="/app/tracker" className="font-semibold text-signal hover:underline">
                add your first
              </Link>
              .
            </p>
          ) : (
            recent.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="text-sm font-medium text-content">{a.company}</div>
                  <div className="text-xs text-muted">{a.role}</div>
                </div>
                <div className="flex items-center gap-4">
                  {a.match != null && (
                    <span className="tabular text-sm font-semibold text-content">{a.match}%</span>
                  )}
                  <StatusPill status={a.status} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
