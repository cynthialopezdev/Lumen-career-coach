import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './shared/Logo.jsx'
import Button from './shared/Button.jsx'
import { Menu, X, ScanLine } from './shared/icons.jsx'

const LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'For Campuses', href: '/demo' },
  { label: 'Resources', href: '#footer' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled
  const linkColor = solid ? 'text-slate hover:text-ink' : 'text-white/80 hover:text-white'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] transition-all duration-300 ${
        solid
          ? 'border-b border-black/5 bg-white/90 backdrop-blur-lg shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-8">
        <a href="#top" aria-label="Lumen home" className="shrink-0">
          <Logo tone={solid ? 'dark' : 'light'} />
        </a>

        {/* desktop links */}
        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-sm font-medium transition-colors ${linkColor}`}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/signin"
            className={`text-sm font-medium transition-colors ${linkColor}`}
          >
            Sign In
          </Link>
          <Button to="/signup" variant={solid ? 'primary' : 'gradient'} size="md">
            <ScanLine className="h-4 w-4" />
            Scan My Resume Free
          </Button>
        </div>

        {/* mobile toggle */}
        <button
          className={`lg:hidden ${solid ? 'text-ink' : 'text-white'}`}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full mx-3 mt-2 rounded-2xl border border-black/5 bg-white p-4 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-mist"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-black/5 pt-3">
              <Link
                to="/signin"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate hover:bg-mist"
              >
                Sign In
              </Link>
              <Button to="/signup" variant="gradient" size="md" onClick={() => setOpen(false)}>
                <ScanLine className="h-4 w-4" />
                Scan My Resume Free
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
