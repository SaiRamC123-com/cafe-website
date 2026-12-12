import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || reduced) return

    setEnabled(true)
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      animate={{ x: pos.x - 10, y: pos.y - 10 }}
      transition={{ type: 'spring', stiffness: 500, damping: 35, mass: 0.3 }}
      className="fixed top-0 left-0 w-5 h-5 rounded-full border border-gold/70 bg-gold/10 pointer-events-none z-[90] hidden lg:block"
    />
  )
}
