import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import Logo from '../components/shared/Logo.jsx'

/** Gate for protected dashboard routes — waits for session restore, then
 *  bounces guests to sign-in. */
export default function RequireAuth({ children }) {
  const { isAuthed, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-midnight">
        <Logo tone="light" />
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    )
  }

  if (!isAuthed) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />
  }
  return children
}
