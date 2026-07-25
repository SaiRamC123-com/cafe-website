import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiShoppingBag, FiMenu, FiX } from 'react-icons/fi'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { itemCount, setIsCartOpen } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { href: '/#menu', label: 'Menu' },
    { href: '/#about', label: 'About' },
    { href: '/#visit', label: 'Visit' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-sm border-b border-line">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-xl tracking-tight">
          Wren <span className="text-sage">&amp;</span> Ash
        </Link>

        <div className="hidden md:flex items-center gap-8 font-body text-sm text-muted">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 border border-ink/15 rounded-full px-4 py-2 text-sm font-mono hover:border-sage hover:text-sage transition-colors"
            aria-label="Open cart"
          >
            <FiShoppingBag size={16} />
            <span>Order</span>
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-sage text-cream text-xs w-5 h-5 rounded-full flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-line"
          >
            <div className="flex flex-col px-6 py-4 gap-4 font-body text-sm text-muted">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-ink transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}