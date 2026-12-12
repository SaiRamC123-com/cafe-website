import { motion } from 'framer-motion'
import { FiShoppingBag } from 'react-icons/fi'
import { menuItems } from '../data/menu.js'
import { useCart } from '../context/CartContext.jsx'

const SIGNATURE_IDS = ['filter-coffee', 'kings-chai', 'golden-milk', 'ginger-lemon']

export default function SignatureShowcase() {
  const { addItem } = useCart()
  const signatures = SIGNATURE_IDS.map((id) => menuItems.find((item) => item.id === id)).filter(Boolean)

  return (
    <section id="signature" className="max-w-7xl mx-auto px-6 py-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14 max-w-2xl"
      >
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-dark mb-3">
          Signature Drink Showcase
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-ink leading-tight">
          Crafted in small batches, poured to perfection.
        </h2>
      </motion.div>

      <div className="space-y-16">
        {signatures.map((item, idx) => {
          const reverse = idx % 2 === 1
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-ivory/60 hover:bg-ivory rounded-[2rem] p-6 sm:p-10 border border-line transition-colors duration-500"
            >
              <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-cream">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-gold-dark bg-gold-light px-3.5 py-1.5 rounded-full mb-4">
                  {item.category}
                </span>

                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl sm:text-4xl text-ink">{item.name}</h3>
                  <span className="font-mono text-2xl font-semibold text-espresso">
                    ₹{item.price}
                  </span>
                </div>

                <p className="text-muted font-body text-base leading-relaxed mt-4 mb-8 max-w-lg">
                  {item.desc}
                </p>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => addItem(item, 1)}
                  className="inline-flex items-center gap-2.5 bg-ink text-cream px-7 py-3.5 rounded-full font-body text-sm font-medium hover:bg-gold hover:text-ink transition-colors shadow-md"
                >
                  <FiShoppingBag size={16} />
                  <span>Add to Order — ₹{item.price}</span>
                </motion.button>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
