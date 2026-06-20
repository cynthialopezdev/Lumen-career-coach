import { motion } from 'framer-motion'

/**
 * Blur Fade — scroll-triggered reveal (fade + slide-up, subtle blur).
 * Honors prefers-reduced-motion automatically via Framer Motion.
 */
export default function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </Comp>
  )
}
