/** Pill badge (full radius) used for pre-headlines and credibility chips. */
export default function Badge({ children, icon: Icon, tone = 'light', className = '' }) {
  const tones = {
    light:
      'bg-white/10 text-white/90 border border-white/15 backdrop-blur-sm',
    solid:
      'bg-signal/10 text-signal border border-signal/20',
    mist: 'bg-mist text-slate border border-black/5',
  }
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${tones[tone]} ${className}`}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </span>
  )
}
