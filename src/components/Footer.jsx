import Logo from './shared/Logo.jsx'
import Button from './shared/Button.jsx'

const COLUMNS = [
  {
    title: 'Product',
    links: ['Features', 'How It Works', 'Pricing', 'Mock Interviews', 'Changelog'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Resume Guides', 'Interview Prep', 'Help Center', 'Student Discount'],
  },
  {
    title: 'For Campuses',
    links: ['Overview', 'Career Centers', 'Bootcamps', 'Book a Demo', 'Partners'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Data Deletion'],
  },
]

const SOCIAL = ['LinkedIn', 'X', 'YouTube', 'TikTok']

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#070d24] text-white/70">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          {/* company column */}
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              The lights coming back on for your job search.
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIAL.map((s) => (
                <a
                  key={s}
                  href="#social"
                  aria-label={s}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[10px] font-semibold text-white/60 transition-colors hover:border-signal/40 hover:text-white"
                >
                  {s.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/55 transition-colors hover:text-signal"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* newsletter */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-white">
              Get job-search tips that actually work.
            </div>
            <div className="text-sm text-white/50">No spam. Unsubscribe anytime.</div>
          </div>
          <form
            className="flex w-full max-w-sm gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="you@school.edu"
              aria-label="Email address"
              className="h-12 flex-1 rounded-lg border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-signal"
            />
            <Button variant="primary" size="md" type="submit" className="!min-h-[48px]">
              Subscribe
            </Button>
          </form>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Lumen. All rights reserved.</span>
          <span>Built for the ones who believe effort should be rewarded.</span>
        </div>
      </div>
    </footer>
  )
}
