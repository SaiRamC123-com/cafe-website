import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiArrowDownRight } from 'react-icons/fi'
import TeaPourAnimation from './TeaPourAnimation.jsx'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])

  return (
    <section
      ref={ref}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-ivory via-cream to-cream"
    >
      {/* Subtle floating decorative coffee beans */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute top-20 left-12 w-5 h-7 rounded-full bg-espresso/10 border border-espresso/15"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 16, 0], rotate: [0, -12, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute bottom-24 left-1/3 w-4 h-6 rounded-full bg-gold/20 border border-gold/30"
      />

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-12 gap-12 items-center w-full">
        <motion.div style={{ y: textY }} className="lg:col-span-6 z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-gold-dark mb-5"
          >
            Velvet &amp; Bean · Artisanal Café
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl text-ink leading-[1.03] tracking-tight"
          >
            Every Sip{' '}
            <span className="italic text-gold-dark block sm:inline">Tells a Story.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-6 max-w-lg text-muted text-lg font-body leading-relaxed"
          >
            Discover handcrafted beverages, refreshing flavours and moments worth slowing down for.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#menu"
              className="inline-flex items-center gap-2.5 bg-ink text-cream px-8 py-4 rounded-full font-body text-sm font-medium hover:bg-gold hover:text-ink transition-colors shadow-lg"
            >
              <span>Explore Menu</span>
              <FiArrowDownRight size={17} />
            </motion.a>
            <a
              href="#signature"
              className="inline-flex items-center px-6 py-4 rounded-full font-body text-sm font-medium text-ink border border-line bg-surface/80 hover:border-gold transition-colors"
            >
              Signature Showcase
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="lg:col-span-6 relative"
        >
          {/* Subtle animated steam wisps */}
          <div aria-hidden="true" className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-4 pointer-events-none z-20">
            {[0, 0.7, 1.4].map((delay, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -28], opacity: [0, 0.45, 0], scaleX: [1, 1.3, 0.9] }}
                transition={{ duration: 3, repeat: Infinity, delay, ease: 'easeInOut' }}
                className="w-2 h-10 rounded-full bg-gradient-to-t from-cream/40 to-transparent blur-sm"
              />
            ))}
          </div>

          <TeaPourAnimation />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="hidden sm:block absolute -bottom-6 -left-6 bg-surface/95 backdrop-blur-md border border-line rounded-2xl px-6 py-4 shadow-xl"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-dark">
              Brewed Fresh Daily
            </p>
            <p className="font-display text-lg text-ink mt-0.5">7:30 AM – 6:00 PM</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
