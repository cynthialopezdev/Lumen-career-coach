import { useTheme } from './ThemeContext.jsx'
import { Sun, Moon } from '../components/shared/icons.jsx'

/** Sun/moon toggle for the dashboard topbar. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className={`flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:bg-canvas hover:text-content ${className}`}
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
