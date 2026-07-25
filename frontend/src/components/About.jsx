import { motion } from 'framer-motion'

const stats = [
  { value: '6am', label: 'first bake' },
  { value: '2x', label: 'roasted weekly' },
  { value: '18h', label: 'cold brew steep' },
]

export default function About() {
  return (
    <section id="about" className="bg-sage-light scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-clay mb-2">About</p>
          <h2 className="font-display text-4xl mb-5">Small batch, on purpose.</h2>
          <p className="text-muted font-body leading-relaxed max-w-md mb-8">
            We roast in small batches twice a week, bake before sunrise, and
            keep the menu short so everything on it is good. No syrups with
            fourteen ingredients — just coffee, milk, and time.
          </p>

          <div className="grid grid-cols-3 gap-4 font-mono text-center">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-surface rounded-2xl py-6 border border-line hover:border-sage hover:shadow-md transition-all"
              >
                <p className="text-3xl font-display">{s.value}</p>
                <p className="text-xs text-muted mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-4"
        >
          <img
            src="https://loremflickr.com/300/400/coffeeroasting"
            alt="Roasting coffee beans"
            className="rounded-2xl object-cover w-full h-64 shadow-sm"
          />
          <img
            src="https://loremflickr.com/300/400/bakery,pastry"
            alt="Fresh baked pastries"
            className="rounded-2xl object-cover w-full h-64 shadow-sm mt-4 md:mt-8"
          />
        </motion.div>
      </div>
    </section>
  )
}