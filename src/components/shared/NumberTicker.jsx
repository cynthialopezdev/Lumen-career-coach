import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring, useTransform, motion } from 'framer-motion'

/**
 * Number Ticker — counts a value up when scrolled into view.
 * The signature "41% → 89%" / score-climb motion. Tabular figures.
 */
export default function NumberTicker({
  value,
  from = 0,
  suffix = '',
  prefix = '',
  decimals = 0,
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const motionValue = useMotionValue(from)
  const spring = useSpring(motionValue, { damping: 26, stiffness: 90 })
  const display = useTransform(spring, (latest) =>
    `${prefix}${latest.toFixed(decimals)}${suffix}`,
  )

  useEffect(() => {
    if (inView) motionValue.set(value)
  }, [inView, value, motionValue])

  return (
    <motion.span ref={ref} className={`tabular ${className}`}>
      {display}
    </motion.span>
  )
}
