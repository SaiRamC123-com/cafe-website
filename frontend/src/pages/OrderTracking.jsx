import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, onSnapshot } from 'firebase/firestore'
import { FiPrinter, FiArrowLeft, FiCheckCircle } from 'react-icons/fi'
import { db } from '../lib/firebase.js'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const STEPS = ['New Order', 'Accepted', 'Preparing', 'Ready for Pickup', 'Completed']

export default function OrderTracking() {
  const { docId } = useParams()
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!docId) return
    let unsub = null
    let interval = null

    const fetchOrder = () => {
      fetch(`${API_URL}/api/orders/${docId}`)
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then(setOrder)
        .catch(() => setError('Could not load order status.'))
    }

    if (db) {
      unsub = onSnapshot(
        doc(db, 'orders', docId),
        (snap) => {
          if (snap.exists()) {
            setOrder({ docId: snap.id, ...snap.data() })
          } else {
            setError('Order not found.')
          }
        },
        () => {
          // Fallback to backend API if Firestore client rules block direct reads
          fetchOrder()
          if (!interval) interval = setInterval(fetchOrder, 5000)
        }
      )
    } else {
      fetchOrder()
      interval = setInterval(fetchOrder, 5000)
    }

    return () => {
      if (unsub) unsub()
      if (interval) clearInterval(interval)
    }
  }, [docId])

  if (error) {
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center">
        <p className="text-muted mb-6">{error}</p>
        <Link to="/" className="bg-ink text-cream px-6 py-3 rounded-full text-sm">
          Back to Menu
        </Link>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center font-mono text-sm text-muted">
        Loading live order status…
      </div>
    )
  }

  const currentIdx = STEPS.indexOf(order.status)

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 space-y-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-ink">
        <FiArrowLeft size={14} />
        <span>Back to Menu</span>
      </Link>

      <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-sm">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-dark mb-1">
          Live Order Tracking
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h1 className="font-display text-3xl text-ink">Ticket #{order.orderId}</h1>
          <span className="font-mono text-xs bg-gold-light text-espresso px-3 py-1 rounded-full font-semibold">
            {order.status}
          </span>
        </div>

        <div className="space-y-3 mb-8">
          {STEPS.map((step, i) => {
            const done = currentIdx >= i
            return (
              <div key={step} className="flex items-center gap-3">
                <FiCheckCircle
                  size={18}
                  className={done ? 'text-sage-dark' : 'text-line'}
                />
                <span className={`text-sm font-body ${done ? 'text-ink font-medium' : 'text-muted'}`}>
                  {step}
                </span>
              </div>
            )
          })}
        </div>

        <div className="border-t border-line pt-5 space-y-2">
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs uppercase text-muted">
              Invoice {order.invoiceNumber || `INV-${order.orderId}`}
            </span>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-gold-dark hover:underline"
            >
              <FiPrinter size={13} />
              <span>Print / Save PDF</span>
            </button>
          </div>
          <ul className="space-y-1.5 font-mono text-sm">
            {order.items?.map((item, idx) => (
              <li key={idx} className="flex justify-between">
                <span>{item.qty}× {item.name}</span>
                <span>₹{item.price * item.qty}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-mono text-sm font-semibold pt-2 border-t border-line">
            <span>Total ({order.paymentMethod || 'Cash at Counter'})</span>
            <span>₹{order.finalAmount ?? order.subtotal}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
