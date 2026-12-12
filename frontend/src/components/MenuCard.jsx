import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../context/CartContext.jsx'

export default function MenuCard({ item }) {
  const { items, addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [imgError, setImgError] = useState(false)

  const cartItem = items.find((i) => i.id === item.id)

  function handleAdd() {
    addItem(item, qty)
    setQty(1)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35 }}
      className="group bg-surface rounded-3xl border border-line overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
        {imgError ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-ivory to-beige px-4 text-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-dark mb-1">
              {item.category}
            </span>
            <span className="font-display text-lg text-ink">{item.name}</span>
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {item.bestseller && (
          <span className="absolute top-3 left-3 bg-ink/85 backdrop-blur-sm text-gold text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full">
            Bestseller
          </span>
        )}
        {cartItem && (
          <span className="absolute top-3 right-3 bg-gold text-ink text-[11px] font-mono font-medium px-2.5 py-1 rounded-full shadow-sm">
            {cartItem.qty} in cart
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl text-ink leading-snug">{item.name}</h3>
          <span className="font-mono text-base font-medium text-espresso shrink-0">
            ₹{item.price}
          </span>
        </div>

        <p className="text-sm text-muted font-body mt-2 leading-relaxed flex-1">
          {item.desc}
        </p>

        <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 bg-ivory rounded-full px-2.5 py-1 border border-line">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-6 h-6 rounded-full flex items-center justify-center text-ink hover:bg-beige transition-colors"
              aria-label={`Decrease ${item.name} quantity`}
            >
              <FiMinus size={12} />
            </button>
            <span className="font-mono text-xs w-5 text-center text-ink">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="w-6 h-6 rounded-full flex items-center justify-center text-ink hover:bg-beige transition-colors"
              aria-label={`Increase ${item.name} quantity`}
            >
              <FiPlus size={12} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 bg-ink text-cream py-2.5 px-4 rounded-full font-body text-xs font-medium tracking-wide flex items-center justify-center gap-2 hover:bg-gold hover:text-ink transition-colors"
          >
            <FiShoppingBag size={14} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}
