import Reveal from './shared/Reveal.jsx'
import { FilterX, Ghost, Snowflake } from './shared/icons.jsx'

const PROBLEMS = [
  {
    icon: FilterX,
    title: 'The ATS Black Hole',
    body: "Your resume gets auto-filtered by software before a human ever reads a single line. You're getting rejected in seconds — for formatting you didn't know was broken.",
    stat: '75%',
    statLabel: 'of resumes are filtered by ATS before a human sees them',
    source: 'Industry estimate — pending sourcing',
  },
  {
    icon: Ghost,
    title: 'No Feedback, No Clue',
    body: "You're ghosted with zero explanation, so you can't tell what's wrong: the resume? the projects? you? You're fixing things blind.",
    stat: '2%',
    statLabel: 'typical entry-level applicant-to-callback rate',
    source: 'Illustrative — pending sourcing',
  },
  {
    icon: Snowflake,
    title: 'Freezing in Interviews',
    body: "The rare interview goes sideways — you ramble, bury the result, and replay it for weeks. Practicing with friends who are just as lost doesn't help.",
    stat: '40%',
    statLabel: 'name interview anxiety as a top barrier',
    source: 'Illustrative — pending sourcing',
  },
]

export default function ProblemGrid() {
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl lg:text-[2.9rem]">
            Sending Applications Into a Black Hole and Hearing… Nothing?
          </h2>
          <p className="mt-4 text-lg text-slate">
            You&apos;ve grinded the problems and shipped the projects. The silence
            isn&apos;t a verdict on you — it&apos;s a system no one ever showed you how to beat.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="flex h-full flex-col rounded-2xl border border-black/5 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-signal/10 text-signal">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate">
                  {p.body}
                </p>
                <div className="mt-6 border-t border-black/5 pt-5">
                  <div className="tabular font-serif text-[2.6rem] leading-none text-ink">
                    {p.stat}
                  </div>
                  <div className="mt-1.5 text-sm text-slate">{p.statLabel}</div>
                  <div className="mt-1 text-xs italic text-slate/70">{p.source}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-slate/70">
            Statistics shown are placeholders pending verified, linkable sources.
            Lumen never ships an unsourced number.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
