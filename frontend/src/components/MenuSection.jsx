import { menu } from '../data/menu.js'
import MenuCard from './MenuCard.jsx'

export default function MenuSection() {
  return (
    <section id="menu" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-20">
      <div className="mb-12 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-clay mb-2">Menu</p>
          <h2 className="font-display text-4xl">What we're serving</h2>
        </div>
        <p className="text-sm text-muted font-body max-w-xs">
          Small menu, made well — everything below is baked or brewed same-day.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
        {menu.map((cat) => (
          <div
            key={cat.category}
            className="rounded-2xl bg-white/60 p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-2 pb-2 border-b border-ink/10">
              {cat.category}
            </h3>
            <div>
              {cat.items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}