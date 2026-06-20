import { useMemo, useState } from 'react'
import Reveal from './shared/Reveal.jsx'
import NumberTicker from './shared/NumberTicker.jsx'
import Button from './shared/Button.jsx'
import { ScanLine, Bolt, Clock } from './shared/icons.jsx'

// Illustrative model from the PRD — multipliers MUST be calibrated against
// real Lumen cohort data before launch.
function estimateImpact({ appsPerWeek, currentReplyRate, hoursPerWeek }) {
  const appsPerMonth = appsPerWeek * 4.3
  const currentCallbacks = appsPerMonth * currentReplyRate
  const optimizedReplyRate = Math.min(currentReplyRate * 2.0, 0.25)
  const projectedCallbacks = appsPerMonth * optimizedReplyRate
  const hoursSavedPerWeek = hoursPerWeek * 0.5
  return {
    currentCallbacks: Math.round(currentCallbacks),
    projectedCallbacks: Math.round(projectedCallbacks),
    hoursSavedPerWeek: Math.round(hoursSavedPerWeek),
  }
}

function Slider({ label, value, min, max, step = 1, suffix = '', onChange }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-medium text-ink">{label}</label>
        <span className="tabular rounded-md bg-signal/10 px-2 py-0.5 text-sm font-semibold text-signal">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full outline-none
          [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-signal [&::-webkit-slider-thumb]:shadow-md
          [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white
          [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-signal"
        style={{
          background: `linear-gradient(to right, #2F6BFF ${pct}%, #e2e8f0 ${pct}%)`,
        }}
      />
    </div>
  )
}

export default function CallbackCalculator() {
  const [appsPerWeek, setAppsPerWeek] = useState(15)
  const [repliesOutOf50, setRepliesOutOf50] = useState(3)
  const [hoursPerWeek, setHoursPerWeek] = useState(12)
  const [role, setRole] = useState('Internship')

  const result = useMemo(
    () =>
      estimateImpact({
        appsPerWeek,
        currentReplyRate: repliesOutOf50 / 50,
        hoursPerWeek,
      }),
    [appsPerWeek, repliesOutOf50, hoursPerWeek],
  )

  const maxBar = Math.max(result.currentCallbacks, result.projectedCallbacks, 1)

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[900px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
            What changes when your applications stop disappearing?
          </h2>
          <p className="mt-4 text-lg text-slate">
            Run your real numbers. No sign-up, no form — just the math.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-8 rounded-3xl border border-black/5 bg-white p-6 shadow-xl shadow-slate/5 sm:p-8 lg:grid-cols-2">
            {/* inputs */}
            <div className="space-y-7">
              <Slider
                label="Applications sent per week"
                value={appsPerWeek}
                min={1}
                max={50}
                onChange={setAppsPerWeek}
              />
              <Slider
                label="Replies in your last 50 applications"
                value={repliesOutOf50}
                min={0}
                max={50}
                onChange={setRepliesOutOf50}
              />
              <Slider
                label="Hours/week applying + prepping"
                value={hoursPerWeek}
                min={0}
                max={30}
                suffix="h"
                onChange={setHoursPerWeek}
              />
              <div>
                <label className="mb-2 block text-sm font-medium text-ink">
                  Target role
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Internship', 'New-grad SWE'].map((r) => (
                    <button
                      key={r}
                      onClick={() => setRole(r)}
                      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                        role === r
                          ? 'border-signal bg-signal/10 text-signal'
                          : 'border-black/10 text-slate hover:bg-mist'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* results */}
            <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-midnight to-indigo p-6 text-white">
              <p className="text-sm font-medium text-white/60">
                Projected callbacks per month
              </p>
              <div className="tabular mt-1 font-serif text-6xl leading-none text-gold">
                <NumberTicker value={result.projectedCallbacks} from={0} />
              </div>

              {/* now vs with-lumen bars */}
              <div className="mt-6 space-y-3">
                {[
                  ['Now', result.currentCallbacks, 'bg-white/30'],
                  ['With Lumen', result.projectedCallbacks, 'bg-gradient-to-r from-teal to-gold'],
                ].map(([label, val, color]) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-xs text-white/70">
                      <span>{label}</span>
                      <span className="tabular">{val}/mo</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${color}`}
                        style={{ width: `${(val / maxBar) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm">
                <Clock className="h-4 w-4 text-aqua" />
                <span className="text-white/80">
                  <b className="tabular text-white">{result.hoursSavedPerWeek}h</b> reclaimed
                  per week
                </span>
              </div>

              <Button to="/signup" variant="gradient" size="md" className="mt-5 w-full">
                <ScanLine className="h-4 w-4" />
                Scan My Resume Free to Get Started
              </Button>
            </div>
          </div>
        </Reveal>

        <p className="mx-auto mt-5 max-w-xl text-center text-xs text-slate/70">
          <Bolt className="mr-1 inline h-3 w-3" />
          Estimates based on typical improvements, not a guarantee. Your results depend
          on your roles, market, and effort.
        </p>
      </div>
    </section>
  )
}
