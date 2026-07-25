import { motion } from 'framer-motion'

export default function Hero() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <section className="relative max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
      {/* soft ambient background blob */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-sage/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs uppercase tracking-widest text-clay mb-4"
          >
            {today} · Open 7:30am – 6pm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl leading-[1.1] md:leading-[1.05]"
          >
            Coffee brewed slow,
            <br />
            served <em className="text-sage not-italic">today</em>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-md text-muted text-lg font-body"
          >
            A small corner for single-origin pour overs, fresh-baked pastries,
            and a place to actually sit down. Order ahead and skip the line.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex items-center gap-4"
          >
            <a
              href="#menu"
              className="bg-ink text-cream px-6 py-3 rounded-full font-body text-sm hover:bg-sage-dark transition-colors"
            >
              View menu
            </a>
            <a
              href="#visit"
              className="font-body text-sm text-muted hover:text-ink transition-colors underline underline-offset-4 decoration-line"
            >
              Find us
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-10 md:mt-0"
        >
          <motion.img
            src="https://loremflickr.com/700/800/coffeeshop,latte"
            alt="Coffee at Wren & Ash"
            className="rounded-3xl shadow-xl object-cover w-full h-[280px] md:h-[500px]"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute -bottom-6 -left-6 bg-cream rounded-2xl shadow-lg px-5 py-4 border border-line">
            <p className="font-display text-2xl">18h</p>
            <p className="text-xs text-muted font-mono uppercase tracking-widest">Cold brew steep</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}