import { Router } from 'express'
import { db } from '../firebase.js'
import { requireOwner } from '../middleware/auth.js'

const router = Router()
const SETTINGS_DOC = db.collection('settings').doc('cafe')

const DEFAULT_SETTINGS = {
  cafeName: 'Velvet & Bean',
  address: '12 Church Street, Mysuru, Karnataka',
  phone: '+91 98765 43210',
  openingHours: '07:30',
  closingHours: '18:00',
  weeklyHoliday: 'None',
  isStoreOpen: true,
  deliveryEnabled: true,
  deliveryRadiusKm: 5,
  minOrderAmount: 0,
  taxRate: 5,
  upiId: 'velvetandbean@upi',
  onlinePaymentEnabled: false,
}

// GET /api/settings — public café settings (used by customer site & owner)
router.get('/', async (req, res) => {
  try {
    const doc = await SETTINGS_DOC.get()
    if (!doc.exists) {
      return res.json(DEFAULT_SETTINGS)
    }
    res.json({ ...DEFAULT_SETTINGS, ...doc.data() })
  } catch (err) {
    console.error('Error fetching settings:', err)
    res.status(500).json({ error: 'Could not load settings.' })
  }
})

// PUT /api/settings — owner updates café settings
router.put('/', requireOwner, async (req, res) => {
  try {
    const updates = {
      ...req.body,
      updatedAt: new Date().toISOString(),
    }
    await SETTINGS_DOC.set(updates, { merge: true })
    const updated = await SETTINGS_DOC.get()
    res.json({ ...DEFAULT_SETTINGS, ...updated.data() })
  } catch (err) {
    console.error('Error updating settings:', err)
    res.status(500).json({ error: 'Could not update settings.' })
  }
})

export default router
