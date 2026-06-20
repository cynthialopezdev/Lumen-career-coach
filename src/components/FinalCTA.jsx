import Reveal from './shared/Reveal.jsx'
import Button from './shared/Button.jsx'
import { ScanLine, Play, Lock } from './shared/icons.jsx'

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-midnight">
      {/* the full Midnight -> Gold journey: "the lights coming back on" */}
      <div className="absolute inset-0 -z-10 bg-brand-gradient" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight/60 via-transparent to-midnight/40" />

      <div className="mx-auto max-w-[800px] px-5 py-28 text-center md:px-8 md:py-36">
        <Reveal>
          <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Stop Guessing and Start Getting Interviews?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
            Find out exactly what&apos;s breaking your applications — and fix it tonight.
            Scan your first resume free, no credit card required.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/signup" variant="light" size="lg">
              <ScanLine className="h-5 w-5" />
              Scan My Resume Free
            </Button>
            <Button
              variant="secondary"
              size="lg"
              as="a"
              href="#demo"
              className="!border-white/40 !text-white hover:!bg-white/10"
            >
              <Play className="h-4 w-4" />
              See How It Works
            </Button>
          </div>

          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-white/65">
            <Lock className="h-4 w-4" />
            Free to start • No credit card • Private • Takes 2 minutes
          </p>
        </Reveal>
      </div>
    </section>
  )
}
