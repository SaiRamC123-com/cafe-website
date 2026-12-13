import { Router } from 'express'
import { db } from '../firebase.js'
import { requireOwner } from '../middleware/auth.js'

const router = Router()
const menuCollection = db.collection('menu')

// GET /api/menu — public menu list
router.get('/', async (req, res) => {
  try {
    const snapshot = await menuCollection.orderBy('displayOrder', 'asc').get()
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
    res.json(items)
  } catch (err) {
    console.error('Error fetching menu:', err)
    res.status(500).json({ error: 'Could not load menu.' })
  }
})

// POST /api/menu — owner adds a new product
router.post('/', requireOwner, async (req, res) => {
  try {
    const { name, category, price, desc, image, available = true, featured = false, bestseller = false, displayOrder = 99 } = req.body
    if (!name || !category || typeof price !== 'number') {
      return res.status(400).json({ error: 'Name, category, and numeric price are required.' })
    }
    const now = new Date().toISOString()
    const docRef = await menuCollection.add({
      name: name.trim(),
      category: category.trim(),
      price,
      desc: (desc || '').trim(),
      image: (image || '').trim(),
      available: Boolean(available),
      featured: Boolean(featured),
      bestseller: Boolean(bestseller),
      displayOrder: Number(displayOrder) || 99,
      createdAt: now,
      updatedAt: now,
    })
    const created = await docRef.get()
    res.status(201).json({ id: created.id, ...created.data() })
  } catch (err) {
    console.error('Error creating menu item:', err)
    res.status(500).json({ error: 'Could not create menu item.' })
  }
})

// PUT /api/menu/:id — owner updates a product
router.put('/:id', requireOwner, async (req, res) => {
  try {
    const docRef = menuCollection.doc(req.params.id)
    const existing = await docRef.get()
    if (!existing.exists) {
      return res.status(404).json({ error: 'Menu item not found.' })
    }
    await docRef.update({
      ...req.body,
      updatedAt: new Date().toISOString(),
    })
    const updated = await docRef.get()
    res.json({ id: updated.id, ...updated.data() })
  } catch (err) {
    console.error('Error updating menu item:', err)
    res.status(500).json({ error: 'Could not update menu item.' })
  }
})

// DELETE /api/menu/:id — owner deletes a product
router.delete('/:id', requireOwner, async (req, res) => {
  try {
    await menuCollection.doc(req.params.id).delete()
    res.json({ deleted: true, id: req.params.id })
  } catch (err) {
    console.error('Error deleting menu item:', err)
    res.status(500).json({ error: 'Could not delete menu item.' })
  }
})

export default router
