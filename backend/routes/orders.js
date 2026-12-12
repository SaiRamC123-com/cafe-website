import { Router } from 'express'
import { db } from '../firebase.js'

const router = Router()

// POST /api/orders — create a new order
router.post('/', async (req, res) => {
  try {
    const { customer, items } = req.body

    const name = typeof customer?.name === 'string' ? customer.name.trim() : ''
    const phone = typeof customer?.phone === 'string' ? customer.phone.trim() : ''
    const notes = typeof customer?.notes === 'string' ? customer.notes.trim() : ''

    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required.' })
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item.' })
    }

    const validItems = items.every(
      (item) =>
        item &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        item.price >= 0 &&
        typeof item.qty === 'number' &&
        item.qty > 0
    )
    if (!validItems) {
      return res.status(400).json({ error: 'Invalid order items.' })
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

    const orderRef = await db.collection('orders').add({
      customer: { name, phone, notes },
      items,
      subtotal,
      status: 'received',
      createdAt: new Date().toISOString(),
    })

    // Short, human-friendly ticket number derived from the doc id
    const ticketNumber = orderRef.id.slice(-5).toUpperCase()

    res.status(201).json({ orderId: ticketNumber, docId: orderRef.id })
  } catch (err) {
    console.error('Error creating order:', err)
    res.status(500).json({ error: 'Could not place order. Please try again.' })
  }
})

// GET /api/orders/:docId — fetch a single order (useful for an admin view later)
router.get('/:docId', async (req, res) => {
  try {
    const doc = await db.collection('orders').doc(req.params.docId).get()
    if (!doc.exists) return res.status(404).json({ error: 'Order not found.' })
    res.json({ id: doc.id, ...doc.data() })
  } catch (err) {
    console.error('Error fetching order:', err)
    res.status(500).json({ error: 'Could not fetch order.' })
  }
})

export default router
