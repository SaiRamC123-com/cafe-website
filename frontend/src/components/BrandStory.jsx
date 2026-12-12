import { motion } from 'framer-motion'

export default function BrandStory() {
  return (
    <section id="story" className="bg-ink text-cream py-24 scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-4">
            Our Philosophy
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight mb-6">
            Crafted With Passion.{' '}
            <span className="italic text-gold block sm:inline">Served With Love.</span>
          </h2>
          <p className="text-cream/75 font-body text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
            Every cup at Velvet &amp; Bean begins with single-origin beans, whole Indian spices, and
            fresh botanicals. We believe great beverages aren&apos;t rushed — they&apos;re steeped,
            frothed, and poured with intention so every visit feels like a quiet ritual.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-cream/15 font-mono">
            <div>
              <p className="text-2xl sm:text-3xl font-display text-gold">34+</p>
              <p className="text-xs text-cream/60 mt-1">Handcrafted Drinks</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-display text-gold">100%</p>
              <p className="text-xs text-cream/60 mt-1">Fresh Ingredients</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-display text-gold">Daily</p>
              <p className="text-xs text-cream/60 mt-1">Small-Batch Brews</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 grid grid-cols-2 gap-5"
        >
          <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-cream/10">
            <img
              src="/images/filter-coffee.jpg"
              alt="Traditional South Indian filter coffee"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-cream/10 mt-8">
            <img
              src="/images/spiced-green-tea.jpg"
              alt="Spiced green tea with whole spices"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
