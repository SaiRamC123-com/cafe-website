import { AnimatePresence, motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import { useCart } from '../context/CartContext.jsx'

export default function Toast() {
  const { toastMessage } = useCart()

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] bg-ink text-cream px-5 py-3 rounded-full shadow-xl flex items-center gap-2.5 text-sm font-body border border-gold/30"
        >
          <FiCheckCircle className="text-gold shrink-0" size={16} />
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
