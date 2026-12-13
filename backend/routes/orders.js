import { Router } from 'express'
import { db } from '../firebase.js'
import { requireOwner } from '../middleware/auth.js'

const router = Router()

const ALLOWED_STATUSES = [
  'New Order',
  'Accepted',
  'Preparing',
  'Ready for Pickup',
  'Out for Delivery',
  'Completed',
  'Cancelled',
]

// GET /api/orders — owner lists all orders (newest first)
router.get('/', requireOwner, async (req, res) => {
  try {
    const snapshot = await db.collection('orders').orderBy('createdAt', 'desc').get()
    const orders = snapshot.docs.map((doc) => ({ docId: doc.id, ...doc.data() }))
    res.json(orders)
  } catch (err) {
    console.error('Error listing orders:', err)
    res.status(500).json({ error: 'Could not fetch orders.' })
  }
})

// POST /api/orders — customer creates a new order
router.post('/', async (req, res) => {
  try {
    const { customer, items, paymentMethod = 'Cash at Counter' } = req.body

    const name = typeof customer?.name === 'string' ? customer.name.trim() : ''
    const phone = typeof customer?.phone === 'string' ? customer.phone.trim() : ''
    const email = typeof customer?.email === 'string' ? customer.email.trim() : ''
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

    // Check store open status from settings
    const settingsDoc = await db.collection('settings').doc('cafe').get()
    const settings = settingsDoc.exists ? settingsDoc.data() : {}
    if (settings.isStoreOpen === false) {
      return res.status(403).json({ error: 'Store is currently closed for orders.' })
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
    const taxRate = Number(settings.taxRate ?? 5)
    const tax = Math.round((subtotal * taxRate) / 100)
    const finalAmount = subtotal + tax
    const now = new Date().toISOString()

    const orderRef = await db.collection('orders').add({
      customer: { name, phone, email, notes },
      items,
      subtotal,
      tax,
      discount: 0,
      finalAmount,
      paymentMethod,
      paymentStatus: 'Pending',
      transactionRef: '',
      status: 'New Order',
      createdAt: now,
      updatedAt: now,
    })

    const orderId = orderRef.id.slice(-5).toUpperCase()
    const invoiceNumber = `INV-${orderId}`
    await orderRef.update({ orderId, invoiceNumber })

    res.status(201).json({ orderId, docId: orderRef.id, invoiceNumber, finalAmount })
  } catch (err) {
    console.error('Error creating order:', err)
    res.status(500).json({ error: 'Could not place order. Please try again.' })
  }
})

// GET /api/orders/:docId — public single order lookup for live customer tracking & invoice
router.get('/:docId', async (req, res) => {
  try {
    const doc = await db.collection('orders').doc(req.params.docId).get()
    if (!doc.exists) return res.status(404).json({ error: 'Order not found.' })
    res.json({ docId: doc.id, ...doc.data() })
  } catch (err) {
    console.error('Error fetching order:', err)
    res.status(500).json({ error: 'Could not fetch order.' })
  }
})

// PATCH /api/orders/:docId/status — owner updates order status
router.patch('/:docId/status', requireOwner, async (req, res) => {
  try {
    const { status } = req.body
    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({ error: 'Invalid order status.' })
    }
    const docRef = db.collection('orders').doc(req.params.docId)
    const existing = await docRef.get()
    if (!existing.exists) return res.status(404).json({ error: 'Order not found.' })

    await docRef.update({ status, updatedAt: new Date().toISOString() })
    const updated = await docRef.get()
    res.json({ docId: updated.id, ...updated.data() })
  } catch (err) {
    console.error('Error updating order status:', err)
    res.status(500).json({ error: 'Could not update order status.' })
  }
})

// PATCH /api/orders/:docId/payment — owner updates payment status
router.patch('/:docId/payment', requireOwner, async (req, res) => {
  try {
    const { paymentStatus, transactionRef = '' } = req.body
    if (!['Pending', 'Paid', 'Failed', 'Refunded'].includes(paymentStatus)) {
      return res.status(400).json({ error: 'Invalid payment status.' })
    }
    const docRef = db.collection('orders').doc(req.params.docId)
    const existing = await docRef.get()
    if (!existing.exists) return res.status(404).json({ error: 'Order not found.' })

    await docRef.update({
      paymentStatus,
      transactionRef,
      paidAt: paymentStatus === 'Paid' ? new Date().toISOString() : null,
      updatedAt: new Date().toISOString(),
    })
    const updated = await docRef.get()
    res.json({ docId: updated.id, ...updated.data() })
  } catch (err) {
    console.error('Error updating payment status:', err)
    res.status(500).json({ error: 'Could not update payment status.' })
  }
})

export default router
