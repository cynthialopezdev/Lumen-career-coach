import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RadialScore, chipStyles, ChipIcon } from '../widgets.jsx'
import { KEYWORDS, FIXES } from '../data.js'
import { Upload, ScanLine, Doc, Check, X, Bolt, ArrowRight, Target } from '../../components/shared/icons.jsx'

function UploadCard({ title, sub, value, onChange, placeholder }) {
  return (
    <div className="rounded-2xl border border-dashed border-black/15 bg-surface p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-content">
        <Doc className="h-4 w-4 text-signal" /> {title}
      </div>
      <p className="mt-1 text-xs text-muted">{sub}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={5}
        className="mt-3 w-full resize-none rounded-lg border border-border bg-canvas/40 p-3 text-sm text-content outline-none placeholder:text-muted/50 focus:border-signal focus:bg-surface"
      />
      <button className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-signal hover:underline">
        <Upload className="h-3.5 w-3.5" /> or upload PDF / DOCX
      </button>
    </div>
  )
}

export default function Scan() {
  const [resume, setResume] = useState('')
  const [jd, setJd] = useState('')
  const [phase, setPhase] = useState('input') // input | scanning | result

  function runScan() {
    setPhase('scanning')
    setTimeout(() => setPhase('result'), 2400)
  }

  const hit = KEYWORDS.filter((k) => k.state === 'hit').length
  const partial = KEYWORDS.filter((k) => k.state === 'partial').length
  const miss = KEYWORDS.filter((k) => k.state === 'miss').length

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {phase === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="space-y-5"
          >
            <p className="text-sm text-muted">
              Paste your resume and a job description. Lumen scores the match and shows you,
              keyword by keyword, what the ATS hits and misses.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <UploadCard
                title="Your resume"
                sub="The latest version you're sending out."
                value={resume}
                onChange={setResume}
                placeholder="Paste your resume text here…"
              />
              <UploadCard
                title="Job description"
                sub="The exact posting you're targeting."
                value={jd}
                onChange={setJd}
                placeholder="Paste the job description here…"
              />
            </div>
            <button
              onClick={runScan}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-6 py-3 font-semibold text-white shadow-lg shadow-signal/25 transition-transform active:scale-[0.98]"
            >
              <ScanLine className="h-5 w-5" />
              Run ATS X-Ray Scan
            </button>
            <p className="text-xs text-muted">
              Tip: leave the boxes empty to try it with our sample CS resume.
            </p>
          </motion.div>
        )}

        {phase === 'scanning' && (
          <motion.div
            key="scanning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative overflow-hidden rounded-2xl border border-border bg-surface p-12 text-center shadow-sm"
          >
            {/* animated beam sweeping resume -> JD */}
            <div className="mx-auto flex max-w-md items-center justify-between">
              <div className="flex h-16 w-12 items-center justify-center rounded-lg bg-canvas">
                <Doc className="h-6 w-6 text-muted" />
              </div>
              <div className="relative mx-3 h-0.5 flex-1 overflow-hidden bg-canvas">
                <motion.div
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-signal to-transparent"
                  animate={{ x: ['-100%', '300%'] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                />
              </div>
              <div className="flex h-16 w-12 items-center justify-center rounded-lg bg-canvas">
                <Target className="h-6 w-6 text-muted" />
              </div>
            </div>
            <p className="mt-6 text-sm font-medium text-content">Scanning your resume…</p>
            <p className="mt-1 text-xs text-muted">
              Matching keywords • Checking ATS formatting • Ranking fixes
            </p>
          </motion.div>
        )}

        {phase === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* score + heatmap */}
            <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface p-6 shadow-sm">
                <RadialScore value={89} from={0} />
                <button
                  onClick={() => setPhase('input')}
                  className="mt-4 text-sm font-semibold text-signal hover:underline"
                >
                  Run another scan
                </button>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                <div className="mb-4 flex flex-wrap gap-2">
                  {[['Hits', hit, 'text-success'], ['Partial', partial, 'text-warning'], ['Missing', miss, 'text-error']].map(
                    ([l, n, c]) => (
                      <div key={l} className="flex-1 rounded-xl bg-canvas px-3 py-2 text-center">
                        <div className={`tabular text-xl font-bold ${c}`}>{n}</div>
                        <div className="text-xs text-muted">{l}</div>
                      </div>
                    ),
                  )}
                </div>
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">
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

            {/* ranked fixes */}
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-semibold text-content">
                <Bolt className="h-5 w-5 text-amber" /> 4 things to fix, ranked
              </h3>
              <div className="mt-4 space-y-3">
                {FIXES.map((f, i) => (
                  <div
                    key={f.title}
                    className="flex gap-3 rounded-xl border border-border bg-canvas/40 p-4"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-signal/15 text-xs font-semibold text-signal">
                      {i + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-content">
                        {f.severity === 'error' ? (
                          <X className="h-3.5 w-3.5 text-error" />
                        ) : (
                          <Bolt className="h-3.5 w-3.5 text-warning" />
                        )}
                        {f.title}
                      </div>
                      <p className="mt-1 text-sm text-muted">{f.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* diff viewer */}
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <h3 className="font-semibold text-content">Resume ↔ JD Diff Viewer</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-error/20 bg-error/[0.03] p-4">
                  <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-error">
                    <X className="h-3.5 w-3.5" /> What the ATS sees now
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 rounded-full ${i % 3 === 0 ? 'bg-error/40' : 'bg-slate/20'}`}
                        style={{ width: `${60 + (i % 4) * 10}%` }}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-error">
                    Two-column layout — skills column dropped.
                  </p>
                </div>
                <div className="rounded-xl border border-success/25 bg-success/[0.04] p-4">
                  <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-success">
                    <Check className="h-3.5 w-3.5" /> Lumen&apos;s suggested rewrite
                  </div>
                  <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-2 rounded-full bg-slate/25"
                        style={{ width: `${78 + (i % 3) * 7}%` }}
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {['CI/CD', 'Docker', 'Kubernetes'].map((k) => (
                      <span
                        key={k}
                        className="rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-medium text-success"
                      >
                        + {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-signal hover:gap-2">
                Apply suggested rewrite <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
