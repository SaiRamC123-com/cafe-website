import { useState, useMemo } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { CATEGORIES, menuItems } from '../data/menu.js'
import MenuCard from './MenuCard.jsx'

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  const groupedByCategory = useMemo(() => {
    if (activeCategory !== 'All' || searchQuery.trim()) return null
    return CATEGORIES.filter((c) => c !== 'All').map((category) => ({
      category,
      items: filteredItems.filter((i) => i.category === category),
    }))
  }, [activeCategory, searchQuery, filteredItems])

  return (
    <section id="menu" className="max-w-7xl mx-auto px-6 py-20 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-dark mb-2">
            Our Menu
          </p>
          <h2 className="font-display text-4xl text-ink">Curated Beverages</h2>
        </div>

        <div className="relative w-full md:w-80">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search coffee, chai, mocktails..."
            className="w-full bg-surface border border-line rounded-full pl-11 pr-10 py-2.5 text-sm font-body text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-gold"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
              aria-label="Clear search"
            >
              <FiX size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 scrollbar-thin">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-xs font-mono tracking-wide transition-all ${
                isActive
                  ? 'bg-ink text-cream shadow-sm'
                  : 'bg-surface text-muted border border-line hover:border-gold hover:text-ink'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      {filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-ivory/60 rounded-3xl border border-line">
          <p className="font-display text-2xl text-ink mb-2">No drinks found</p>
          <p className="text-sm text-muted font-body mb-5">
            Try a different keyword or browse all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All')
              setSearchQuery('')
            }}
            className="bg-ink text-cream px-6 py-2.5 rounded-full text-xs font-body hover:bg-gold hover:text-ink transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : groupedByCategory ? (
        <div className="space-y-16">
          {groupedByCategory.map((group) => (
            <div key={group.category}>
              <div className="flex items-baseline justify-between border-b border-line pb-3 mb-7">
                <h3 className="font-display text-2xl text-ink">{group.category}</h3>
                <span className="font-mono text-xs text-muted">
                  {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {group.items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}
