import { motion } from 'framer-motion'
import Button from './shared/Button.jsx'
import Badge from './shared/Badge.jsx'
import ScoreGauge from './shared/ScoreGauge.jsx'
import { Sparkles, ScanLine, Play, Lock } from './shared/icons.jsx'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-midnight"
    >
      {/* Brand gradient wash — subtle so it doesn't fight the copy */}
      <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-90" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/70 via-midnight/40 to-midnight/80" />
      {/* aurora blobs */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-signal/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 top-1/3 -z-10 h-80 w-80 rounded-full bg-amber/30 blur-[120px]" />

      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 pb-20 pt-28 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-36">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge icon={Sparkles} tone="light">
              Built for CS students &amp; new grads
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 font-serif text-[2.6rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.7rem] lg:leading-[1.05]"
          >
            Stop Applying Into the Void.{' '}
            <span className="text-brand-gradient">Start Getting Callbacks.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/75"
          >
            Lumen scans your resume against any job description, shows you exactly
            what&apos;s breaking your applications, and coaches you through mock
            interviews — so you walk in ready.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button to="/signup" variant="gradient" size="lg">
              <ScanLine className="h-5 w-5" />
              Scan My Resume Free
            </Button>
            <Button variant="secondary" size="lg" as="a" href="#demo"
              className="!border-white/30 !text-white hover:!bg-white/10">
              <Play className="h-4 w-4" />
              See How It Works
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-4 flex items-center gap-2 text-sm text-white/55"
          >
            <Lock className="h-4 w-4" />
            Free to start • No credit card • Your resume stays private
          </motion.p>

          {/* aggregate stat bar (placeholder figures) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6"
          >
            {[
              ['48K+', 'Resumes scanned'],
              ['2.1×', 'Avg. callback lift'],
              ['30 sec', 'To your first score'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="tabular font-serif text-2xl text-white">{n}</div>
                <div className="text-xs text-white/50">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: product preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="relative"
        >
          <ScoreGauge />
        </motion.div>
      </div>
    </section>
  )
}
