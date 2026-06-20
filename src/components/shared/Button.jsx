import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const MotionLink = motion.create(Link)

/**
 * Lumen button system.
 * - primary  : Signal Blue, white text (default action)
 * - gradient : full brand gradient (hero + final CTA "brand moments")
 * - secondary: transparent w/ 2px Signal Blue border (ghost/outline)
 * - ghost    : text-only, Signal Blue
 */
const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-lg ' +
  'transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ' +
  'min-h-[48px] select-none whitespace-nowrap'

const sizes = {
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-base md:text-[17px]',
}

const variants = {
  primary:
    'bg-signal text-white shadow-lg shadow-signal/25 hover:bg-[#2257d6] active:scale-[0.98]',
  gradient:
    'bg-brand-gradient text-white shadow-xl shadow-indigo/30 ' +
    'hover:shadow-2xl hover:shadow-signal/40 active:scale-[0.98] ' +
    'relative overflow-hidden bg-[length:200%_200%] hover:bg-[position:100%_50%]',
  secondary:
    'bg-transparent border-2 border-signal text-signal hover:bg-signal/10 active:scale-[0.98]',
  ghost: 'bg-transparent text-signal hover:underline underline-offset-4 min-h-0 px-2',
  light:
    'bg-white text-midnight shadow-lg hover:bg-mist active:scale-[0.98]',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'lg',
  as = 'button',
  to,
  className = '',
  ...props
}) {
  // `to` → client-side router link; otherwise the requested element.
  const Comp = to ? MotionLink : motion[as] ?? motion.button
  const extra = to ? { to } : {}
  return (
    <Comp
      whileTap={{ scale: 0.98 }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...extra}
      {...props}
    >
      {children}
    </Comp>
  )
}
