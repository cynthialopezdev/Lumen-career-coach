import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext.jsx'
import { ThemeProvider } from './theme/ThemeContext.jsx'
import RequireAuth from './auth/RequireAuth.jsx'
import LandingPage from './pages/LandingPage.jsx'
import Logo from './components/shared/Logo.jsx'

// Code-split auth + dashboard so the landing page (conversion-critical, needs a
// fast first paint) doesn't ship the dashboard or Supabase client up front.
const SignUp = lazy(() => import('./auth/SignUp.jsx'))
const SignIn = lazy(() => import('./auth/SignIn.jsx'))
const DemoForm = lazy(() => import('./pages/DemoForm.jsx'))
const DashboardLayout = lazy(() => import('./dashboard/DashboardLayout.jsx'))
const Overview = lazy(() => import('./dashboard/pages/Overview.jsx'))
const Scan = lazy(() => import('./dashboard/pages/Scan.jsx'))
const Skills = lazy(() => import('./dashboard/pages/Skills.jsx'))
const Interview = lazy(() => import('./dashboard/pages/Interview.jsx'))
const Tracker = lazy(() => import('./dashboard/pages/Tracker.jsx'))
const Resumes = lazy(() => import('./dashboard/pages/Resumes.jsx'))
const Settings = lazy(() => import('./dashboard/pages/Settings.jsx'))

function RouteFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-midnight">
      <Logo tone="light" />
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-white" />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/demo" element={<DemoForm />} />

            <Route
              path="/app"
              element={
                <RequireAuth>
                  <DashboardLayout />
                </RequireAuth>
              }
            >
              <Route index element={<Overview />} />
              <Route path="scan" element={<Scan />} />
              <Route path="skills" element={<Skills />} />
              <Route path="interview" element={<Interview />} />
              <Route path="tracker" element={<Tracker />} />
              <Route path="resumes" element={<Resumes />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
    </ThemeProvider>
  )
}
