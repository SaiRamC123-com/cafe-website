import { FiPlus, FiCheck } from 'react-icons/fi'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function MenuCard({ item }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 900)
  }

  return (
    <div className="group flex items-start gap-4 py-5 border-b border-line last:border-b-0">
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-12 sm:w-16 sm:h-16 rounded-xl object-cover shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      )}

      <div className="flex-1 min-w-0">
        <h3 className="font-display text-lg">{item.name}</h3>
        <p className="text-sm text-muted mt-1 font-body max-w-sm">{item.desc}</p>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <span className="font-mono text-sm text-ink/80">₹{item.price}</span>
        <button
          onClick={handleAdd}
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
            added
              ? 'bg-sage border-sage text-cream scale-110'
              : 'border-ink/15 hover:bg-sage hover:border-sage hover:text-cream'
          }`}
          aria-label={`Add ${item.name} to order`}
        >
          {added ? <FiCheck size={16} /> : <FiPlus size={16} />}
        </button>
      </div>
    </div>
  )
}