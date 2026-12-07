"use client"

import { motion, useReducedMotion } from "motion/react"

/**
 * Fade-and-rise when a block scrolls into view, so each section arrives as one unit.
 * With reduced motion requested, content renders in place with no animation.
 * Not used above the fold, so the hero (the LCP element) paints immediately.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  )
}
