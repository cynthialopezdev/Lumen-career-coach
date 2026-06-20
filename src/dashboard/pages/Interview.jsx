import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { INTERVIEW_QUESTIONS } from '../data.js'
import { Mic, Check, Bolt, ArrowRight, X } from '../../components/shared/icons.jsx'

function fmt(s) {
  const m = Math.floor(s / 60)
  const sec = String(s % 60).padStart(2, '0')
  return `${m}:${sec}`
}

const FEEDBACK = [
  { label: 'Structure (STAR)', score: 8, note: 'Clear Situation and Task. Good arc.', tone: 'success' },
  { label: 'Specificity', score: 6, note: 'Add concrete metrics — “cut build time 40%”.', tone: 'warning' },
  { label: 'Result', score: 9, note: 'Strong, quantified outcome. Keep this.', tone: 'success' },
]

export default function Interview() {
  const [qIndex, setQIndex] = useState(0)
  const [phase, setPhase] = useState('ready') // ready | recording | feedback
  const [seconds, setSeconds] = useState(0)
  const [answer, setAnswer] = useState('')
  const timer = useRef(null)

  const q = INTERVIEW_QUESTIONS[qIndex]

  useEffect(() => () => clearInterval(timer.current), [])

  function start() {
    setPhase('recording')
    setSeconds(0)
    timer.current = setInterval(() => setSeconds((s) => s + 1), 1000)
  }
  function stop() {
    clearInterval(timer.current)
    setPhase('feedback')
  }
  function next() {
    clearInterval(timer.current)
    setQIndex((i) => (i + 1) % INTERVIEW_QUESTIONS.length)
    setAnswer('')
    setSeconds(0)
    setPhase('ready')
  }

  const avg = (FEEDBACK.reduce((a, f) => a + f.score, 0) / FEEDBACK.length).toFixed(1)

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted">
        Practice real behavioral and technical questions. Lumen scores your answer on
        structure, specificity, and result using the STAR method — and shows you how to rebuild it.
      </p>

      {/* question card */}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        <div className="flex items-center justify-between bg-midnight px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
              {q.type}
            </span>
            Question {qIndex + 1} of {INTERVIEW_QUESTIONS.length}
          </div>
          {phase === 'recording' && (
            <div className="flex items-center gap-2 text-sm text-white">
              <span className="flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-error opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-error" />
              </span>
              <span className="tabular">{fmt(seconds)}</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <p className="text-lg font-medium text-content">{q.prompt}</p>

          <AnimatePresence mode="wait">
            {phase === 'ready' && (
              <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <button
                  onClick={start}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-6 py-3 font-semibold text-white shadow-lg shadow-signal/25 active:scale-[0.98]"
                >
                  <Mic className="h-5 w-5" /> Start answering
                </button>
              </motion.div>
            )}

            {phase === 'recording' && (
              <motion.div key="rec" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  rows={6}
                  autoFocus
                  placeholder="Speak or type your answer… (Situation, Task, Action, Result)"
                  className="mt-4 w-full resize-none rounded-lg border border-border bg-canvas/40 p-3 text-sm text-content outline-none placeholder:text-muted/50 focus:border-signal focus:bg-surface"
                />
                <div className="mt-3 flex gap-3">
                  <button
                    onClick={stop}
                    className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2257d6]"
                  >
                    <Check className="h-4 w-4" /> Submit for feedback
                  </button>
                  <button
                    onClick={next}
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted hover:bg-canvas"
                  >
                    <X className="h-4 w-4" /> Skip
                  </button>
                </div>
              </motion.div>
            )}

            {phase === 'feedback' && (
              <motion.div
                key="fb"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5"
              >
                <div className="flex items-center gap-3 rounded-xl bg-canvas/60 p-4">
                  <div className="tabular flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient font-serif text-xl text-white">
                    {avg}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-content">STAR score: {avg}/10</div>
                    <div className="text-xs text-muted">
                      Answered in {fmt(seconds)} · one fix from a great answer.
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {FEEDBACK.map((f) => (
                    <div key={f.label} className="rounded-xl border border-border p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-content">{f.label}</span>
                        <span
                          className={`tabular text-sm font-bold ${
                            f.tone === 'success' ? 'text-success' : 'text-[#b45309]'
                          }`}
                        >
                          {f.score}/10
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-canvas">
                        <div
                          className={`h-full rounded-full ${
                            f.tone === 'success' ? 'bg-success' : 'bg-warning'
                          }`}
                          style={{ width: `${f.score * 10}%` }}
                        />
                      </div>
                      <p className="mt-2 flex items-start gap-1.5 text-xs text-muted">
                        {f.tone === 'success' ? (
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                        ) : (
                          <Bolt className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" />
                        )}
                        {f.note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => setPhase('recording')}
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-content hover:bg-canvas"
                  >
                    Rebuild this answer
                  </button>
                  <button
                    onClick={next}
                    className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2257d6]"
                  >
                    Next question <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
