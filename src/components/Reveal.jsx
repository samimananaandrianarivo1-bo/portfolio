import { motion, useReducedMotion } from 'framer-motion'

/**
 * Révèle un bloc au scroll, avec respect de prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  once = true,
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
