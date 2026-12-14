'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion'

// ─────────────────────────────────────────────────────────────────────────────
// Shared count-up number. Triggers once, when scrolled into view, so it works
// the same whether it sits in the Hero (always visible) or further down a page.
// ─────────────────────────────────────────────────────────────────────────────

interface AnimatedCounterProps {
  end:       number
  suffix?:   string
  prefix?:   string
  decimals?: number
  duration?: number
  delay?:    number
  className?: string
}

export function AnimatedCounter({
  end, suffix = '', prefix = '', decimals = 0, duration = 2, delay = 0, className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })
  const motionValue = useMotionValue(0)
  const rounded = useTransform(motionValue, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString()
  )

  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => {
      animate(motionValue, end, { duration, delay: 0, ease: [0.16, 1, 0.3, 1] })
    }, delay * 1000)
    return () => clearTimeout(t)
  }, [inView, motionValue, end, duration, delay])

  return (
    <span ref={ref} className={className}>
      {prefix}
      <motion.span className="tabular-nums">{rounded}</motion.span>
      {suffix}
    </span>
  )
}
