import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiMinus, FiPlus, FiTrash2, FiCoffee } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQty, removeItem, subtotal } = useCart()
  const navigate = useNavigate()

  function handleCheckout() {
    setIsCartOpen(false)
    navigate('/checkout')
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs z-40"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-surface z-50 shadow-2xl flex flex-col"
          >
            <div className="bg-ink text-cream px-6 py-5 flex items-center justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  Order Summary
                </p>
                <h2 className="font-display text-2xl mt-0.5">Your Cart</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-9 h-9 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
                aria-label="Close cart"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-ivory border border-line flex items-center justify-center text-gold-dark mb-4">
                    <FiCoffee size={28} />
                  </div>
                  <h3 className="font-display text-xl text-ink mb-2">Your cart is empty</h3>
                  <p className="text-muted font-body text-sm max-w-xs mb-6">
                    Explore our handcrafted coffees, teas, mocktails, and fruit crushes to start your order.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="bg-ink text-cream px-6 py-2.5 rounded-full font-body text-xs font-medium hover:bg-gold hover:text-ink transition-colors"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="py-4 flex gap-3.5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover bg-ivory border border-line shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start gap-2">
                            <p className="font-display text-base text-ink truncate">{item.name}</p>
                            <p className="font-mono text-sm font-medium text-ink shrink-0">
                              ₹{item.price * item.qty}
                            </p>
                          </div>
                          <p className="font-mono text-xs text-muted mt-0.5">₹{item.price} each</p>

                          <div className="flex items-center gap-2.5 mt-2.5">
                            <button
                              onClick={() => updateQty(item.id, item.qty - 1)}
                              className="w-6 h-6 border border-line rounded-full flex items-center justify-center hover:border-gold text-ink"
                              aria-label={`Decrease ${item.name} quantity`}
                            >
                              <FiMinus size={11} />
                            </button>
                            <span className="font-mono text-xs w-4 text-center">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1)}
                              className="w-6 h-6 border border-line rounded-full flex items-center justify-center hover:border-gold text-ink"
                              aria-label={`Increase ${item.name} quantity`}
                            >
                              <FiPlus size={11} />
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="ml-auto text-muted hover:text-espresso transition-colors"
                              aria-label={`Remove ${item.name}`}
                            >
                              <FiTrash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            <div className="border-t border-line bg-ivory/60 px-6 py-5 space-y-3">
              <div className="flex justify-between font-mono text-xs text-muted">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between font-mono text-base font-semibold text-ink pt-2 border-t border-line">
                <span>Total Bill</span>
                <span>₹{subtotal}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={items.length === 0}
                className="w-full bg-ink text-cream py-3.5 rounded-full font-body text-sm font-medium hover:bg-gold hover:text-ink transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Proceed to Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
