import { Router } from 'express'
import { db } from '../firebase.js'
import { requireOwner } from '../middleware/auth.js'

const router = Router()

// GET /api/customers — owner-only customer directory aggregated from orders
router.get('/', requireOwner, async (req, res) => {
  try {
    const snapshot = await db.collection('orders').orderBy('createdAt', 'desc').get()
    const map = new Map()

    for (const doc of snapshot.docs) {
      const order = { id: doc.id, ...doc.data() }
      const phone = (order.customer?.phone || '').trim()
      if (!phone) continue

      const existing = map.get(phone) || {
        phone,
        name: order.customer?.name || 'Guest',
        email: order.customer?.email || '',
        totalOrders: 0,
        totalSpent: 0,
        lastOrderDate: order.createdAt,
        orders: [],
      }

      existing.totalOrders += 1
      if (order.status !== 'Cancelled' && order.status !== 'Rejected') {
        existing.totalSpent += Number(order.finalAmount ?? order.subtotal ?? 0)
      }
      if (!existing.lastOrderDate || order.createdAt > existing.lastOrderDate) {
        existing.lastOrderDate = order.createdAt
        existing.name = order.customer?.name || existing.name
      }
      existing.orders.push({
        docId: doc.id,
        orderId: order.orderId || doc.id.slice(-5).toUpperCase(),
        finalAmount: order.finalAmount ?? order.subtotal ?? 0,
        status: order.status,
        createdAt: order.createdAt,
      })

      map.set(phone, existing)
    }

    res.json(Array.from(map.values()))
  } catch (err) {
    console.error('Error fetching customers:', err)
    res.status(500).json({ error: 'Could not load customers.' })
  }
})

export default router
