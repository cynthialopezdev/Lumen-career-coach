import Reveal from './shared/Reveal.jsx'
import Button from './shared/Button.jsx'
import { Play, ScanLine } from './shared/icons.jsx'

export default function DemoVideo() {
  return (
    <section id="demo" className="bg-mist/60 py-20 md:py-28">
      <div className="mx-auto max-w-[900px] px-5 md:px-8">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
            Watch Lumen Turn a 41% Match Into 89%
          </h2>
          <p className="mt-4 text-lg text-slate">
            A 3-minute walkthrough: scan → diagnosis → fix → mock interview.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <button
            className="group relative mt-10 block aspect-video w-full overflow-hidden rounded-3xl border border-black/5 bg-midnight shadow-2xl"
            aria-label="Play the Lumen walkthrough video"
          >
            {/* thumbnail: gradient + score-gauge motif */}
            <div className="absolute inset-0 bg-brand-gradient opacity-90" />
            <div className="absolute inset-0 bg-midnight/40" />
            <div className="pointer-events-none absolute -right-10 top-6 h-48 w-48 rounded-full bg-amber/30 blur-3xl" />

            <div className="relative flex h-full flex-col items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-midnight shadow-xl transition-transform group-hover:scale-110">
                <Play className="ml-1 h-8 w-8" />
              </span>
              <div className="mt-5 tabular font-serif text-4xl text-white">
                41% <span className="text-white/50">→</span> 89%
              </div>
              <span className="mt-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/70 backdrop-blur">
                2:48 • Captions included
              </span>
            </div>
          </button>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div className="flex flex-wrap justify-center gap-2 text-xs text-slate">
              {['ATS scan', 'Mock interview', 'Pricing'].map((t) => (
                <span key={t} className="rounded-full bg-white px-3 py-1 shadow-sm">
                  Skip to: {t}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 text-center">
            <Button to="/signup" variant="primary" size="md">
              <ScanLine className="h-4 w-4" />
              Ready to try it on your resume? Scan it free.
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
