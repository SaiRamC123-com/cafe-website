import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', notes: '', paymentMethod: 'Cash at Counter' })
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('')
  const [orderId, setOrderId] = useState(null)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (items.length === 0) return

    const trimmedCustomer = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
    }
    if (!trimmedCustomer.name || !trimmedCustomer.phone) {
      setStatus('error')
      return
    }

    setStatus('submitting')

    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: trimmedCustomer,
          items,
          subtotal,
          paymentMethod: form.paymentMethod,
        }),
      })
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `Order failed (${res.status})`)
      }
      const data = await res.json()
      setOrderId(data.orderId)
      setStatus('success')
      clearCart()
      if (data.docId) {
        navigate(`/track/${data.docId}`)
      }
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong placing your order. Try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-clay mb-3">Order placed</p>
        <h1 className="font-display text-4xl mb-4">Ticket #{orderId}</h1>
        <p className="text-muted font-body mb-8">
          We've got it. Come by the counter and give us your name when you arrive.
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-ink text-cream px-6 py-3 rounded-full font-body text-sm hover:bg-sage-dark transition-colors"
        >
          Back to menu
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-clay mb-2">Checkout</p>
      <h1 className="font-display text-4xl mb-8">Finish your order</h1>

      {items.length === 0 ? (
        <p className="text-muted font-body">
          Your ticket is empty.{' '}
          <button onClick={() => navigate('/')} className="text-sage underline">
            Go back to the menu
          </button>
        </p>
      ) : (
        <>
          <ul className="font-mono text-sm divide-y divide-line mb-6 border-y border-line">
            {items.map((item) => (
              <li key={item.id} className="py-3 flex justify-between">
                <span>{item.qty}× {item.name}</span>
                <span>₹{item.price * item.qty}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-mono text-sm mb-8">
            <span className="text-muted">Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted mb-1.5">Name</label>
              <input
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full bg-surface border border-line rounded-xl px-4 py-2.5 text-sm font-body outline-none focus:ring-2 focus:ring-sage"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted mb-1.5">Phone</label>
              <input
                name="phone"
                required
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className="w-full bg-surface border border-line rounded-xl px-4 py-2.5 text-sm font-body outline-none focus:ring-2 focus:ring-sage"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted mb-1.5">Notes (optional)</label>
              <textarea
                name="notes"
                rows={2}
                value={form.notes}
                onChange={handleChange}
                className="w-full bg-surface border border-line rounded-xl px-4 py-2.5 text-sm font-body outline-none focus:ring-2 focus:ring-sage resize-none"
              />
            </div>

            {status === 'error' && (
              <p className="text-sm text-clay">{errorMsg || 'Something went wrong placing your order. Try again.'}</p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-ink text-cream py-3 rounded-full font-body text-sm hover:bg-sage-dark transition-colors disabled:opacity-40"
            >
              {status === 'submitting' ? 'Placing order…' : `Place order — ₹${subtotal}`}
            </button>
          </form>
        </>
      )}
    </div>
  )
}
