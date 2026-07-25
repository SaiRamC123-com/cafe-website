import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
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
            className="fixed inset-0 bg-ink/30 z-40"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-surface z-50 shadow-xl flex flex-col"
          >
            {/* Ticket header */}
            <div className="tear-edge bg-ink text-cream px-6 pt-6 pb-5 flex items-center justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-cream/60">Order Ticket</p>
                <h2 className="font-display text-2xl mt-1">Your Order</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="p-2 -m-2"
              >
                <FiX size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-4">
              {items.length === 0 ? (
                <p className="text-muted font-body text-sm mt-10 text-center">
                  Nothing on the ticket yet — add something from the menu.
                </p>
              ) : (
                <ul className="divide-y divide-line font-mono text-sm">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, y: -12, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="py-4"
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <p className="font-body text-ink">{item.name}</p>
                            <p className="text-xs text-muted mt-0.5">₹{item.price} each</p>
                          </div>
                          <p className="shrink-0">₹{item.price * item.qty}</p>
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="w-8 h-8 border border-ink/15 rounded-full flex items-center justify-center active:bg-sage/10 hover:border-sage hover:text-sage transition-colors"
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <FiMinus size={14} />
                          </button>
                          <span className="w-4 text-center">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="w-8 h-8 border border-ink/15 rounded-full flex items-center justify-center active:bg-sage/10 hover:border-sage hover:text-sage transition-colors"
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <FiPlus size={14} />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto p-2 -m-2 text-muted hover:text-clay"
                            aria-label={`Remove ${item.name}`}
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            <div className="border-t border-dashed border-line px-6 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <div className="flex justify-between font-mono text-sm mb-4">
                <span className="text-muted">Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={items.length === 0}
                className="w-full bg-ink text-cream py-3 rounded-full font-body text-sm hover:bg-sage-dark transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}