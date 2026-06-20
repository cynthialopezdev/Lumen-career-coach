/** Lumen wordmark — a radiating "lumen" mark + name.
 *  `tone` controls text color for dark (over hero) vs light backgrounds. */
export default function Logo({ tone = 'light', className = '' }) {
  const text = tone === 'light' ? 'text-white' : 'text-ink'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="lumenMark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2F6BFF" />
            <stop offset="0.55" stopColor="#14B8C4" />
            <stop offset="1" stopColor="#FCD34D" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="15" fill="#0B1437" />
        <circle cx="16" cy="16" r="6.5" fill="url(#lumenMark)" />
        {/* rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <rect
            key={a}
            x="15.1"
            y="1.5"
            width="1.8"
            height="4.5"
            rx="0.9"
            fill="url(#lumenMark)"
            transform={`rotate(${a} 16 16)`}
          />
        ))}
      </svg>
      <span className={`font-serif text-[22px] leading-none tracking-tight ${text}`}>
        Lumen
      </span>
    </span>
  )
}
