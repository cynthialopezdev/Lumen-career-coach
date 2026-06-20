import { useState } from 'react'
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'
import Logo from '../components/shared/Logo.jsx'
import ThemeToggle from '../theme/ThemeToggle.jsx'
import {
  Grid,
  ScanLine,
  Radar,
  Mic,
  Doc,
  Layers,
  Logout,
  Menu,
  X,
  Sparkles,
} from '../components/shared/icons.jsx'

const NAV = [
  { to: '/app', label: 'Overview', icon: Grid, end: true },
  { to: '/app/scan', label: 'Resume Scan', icon: ScanLine },
  { to: '/app/resumes', label: 'My Resumes', icon: Layers },
  { to: '/app/skills', label: 'Skill-Gap Radar', icon: Radar },
  { to: '/app/interview', label: 'Mock Interview', icon: Mic },
  { to: '/app/tracker', label: 'Application Tracker', icon: Doc },
]

const TITLES = {
  '/app': 'Overview',
  '/app/scan': 'Resume Scan',
  '/app/resumes': 'My Resumes',
  '/app/skills': 'Skill-Gap Radar',
  '/app/interview': 'Mock Interview',
  '/app/tracker': 'Application Tracker',
  '/app/settings': 'Settings',
}

function SidebarContent({ onNavigate }) {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex h-full flex-col">
      <div className="px-6 py-5">
        <NavLink to="/app" onClick={onNavigate}>
          <Logo tone="light" />
        </NavLink>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/55 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* upgrade nudge */}
      <div className="mx-3 mb-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Sparkles className="h-4 w-4 text-amber" /> Free plan
        </div>
        <p className="mt-1 text-xs text-white/55">
          2 of 3 scans used this month. Go Pro for unlimited.
        </p>
        <button
          onClick={() => navigate('/app?upgrade=1')}
          className="mt-3 w-full rounded-lg bg-brand-gradient px-3 py-2 text-xs font-semibold text-white"
        >
          Upgrade to Pro
        </button>
      </div>

      {/* user */}
      <div className="flex items-center gap-3 border-t border-white/10 px-4 py-4">
        <NavLink
          to="/app/settings"
          onClick={onNavigate}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 -m-1 hover:bg-white/5"
          title="Settings"
        >
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt=""
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm font-semibold text-white">
              {(user?.name || 'U').slice(0, 2).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-white">{user?.name}</div>
            <div className="truncate text-xs text-white/45">{user?.email}</div>
          </div>
        </NavLink>
        <button
          onClick={() => {
            signOut()
            navigate('/')
          }}
          aria-label="Sign out"
          className="text-white/50 hover:text-white"
        >
          <Logout className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const title = TITLES[location.pathname] || 'Dashboard'

  return (
    <div className="min-h-screen bg-canvas/60">
      {/* desktop sidebar */}
      <aside
        className="fixed left-0 top-0 hidden w-64 bg-midnight lg:block"
        style={{ height: '100vh' }}
      >
        <SidebarContent />
      </aside>

      {/* mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-full w-64 bg-midnight">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        {/* topbar */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-surface/90 px-5 backdrop-blur-lg md:px-8">
          <div className="flex items-center gap-3">
            <button
              className="text-content lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
            <div>
              <div className="text-xs text-muted">Lumen / {title}</div>
              <h1 className="text-lg font-semibold text-content">{title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <NavLink
              to="/app/scan"
              className="hidden items-center gap-2 rounded-lg bg-signal px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#2257d6] sm:flex"
            >
              <ScanLine className="h-4 w-4" />
              New Scan
            </NavLink>
          </div>
        </header>

        <main className="mx-auto max-w-[1200px] px-5 py-7 md:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
