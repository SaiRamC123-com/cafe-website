import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FiShoppingBag, FiMenu, FiX } from 'react-icons/fi'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { itemCount, setIsCartOpen } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  function handleSectionClick(e, sectionId) {
    e.preventDefault()
    setMobileOpen(false)
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    navigate('/')
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-line">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-tight text-ink">
          Velvet <span className="text-gold-dark">&amp;</span> Bean
        </Link>

        <div className="hidden md:flex items-center gap-8 font-body text-sm text-muted">
          <a href="/#featured" onClick={(e) => handleSectionClick(e, 'featured')} className="hover:text-ink transition-colors">
            Featured
          </a>
          <a href="/#popular" onClick={(e) => handleSectionClick(e, 'popular')} className="hover:text-ink transition-colors">
            Popular
          </a>
          <a href="/#menu" onClick={(e) => handleSectionClick(e, 'menu')} className="hover:text-ink transition-colors">
            Full Menu
          </a>
          <a href="/#visit" onClick={(e) => handleSectionClick(e, 'visit')} className="hover:text-ink transition-colors">
            Visit
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-surface border border-line rounded-full px-4 py-2 text-sm font-mono text-ink hover:border-gold transition-colors shadow-sm"
            aria-label="Open cart"
          >
            <FiShoppingBag size={16} />
            <span>Cart</span>
            {itemCount > 0 && (
              <span className="bg-gold text-ink text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden w-10 h-10 rounded-full border border-line bg-surface flex items-center justify-center text-ink"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-cream px-6 py-4 flex flex-col gap-3 font-body text-sm text-ink">
          <a href="/#featured" onClick={(e) => handleSectionClick(e, 'featured')} className="py-1.5">Featured Drinks</a>
          <a href="/#popular" onClick={(e) => handleSectionClick(e, 'popular')} className="py-1.5">Popular Choices</a>
          <a href="/#menu" onClick={(e) => handleSectionClick(e, 'menu')} className="py-1.5">Full Menu</a>
          <a href="/#visit" onClick={(e) => handleSectionClick(e, 'visit')} className="py-1.5">Visit Us</a>
        </div>
      )}
    </header>
  )
}
