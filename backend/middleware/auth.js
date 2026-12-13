import admin from 'firebase-admin'

const OWNER_EMAILS = (process.env.OWNER_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean)

export async function requireOwner(req, res, next) {
  try {
    const authHeader = req.headers.authorization || ''
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null

    if (!token) {
      return res.status(401).json({ error: 'Authentication required.' })
    }

    const decoded = await admin.auth().verifyIdToken(token)
    const email = (decoded.email || '').toLowerCase()

    // Allow if custom claim role === 'owner' OR email is in OWNER_EMAILS (or if OWNER_EMAILS is unset, any verified Firebase user in this project)
    const isOwner =
      decoded.role === 'owner' ||
      OWNER_EMAILS.length === 0 ||
      OWNER_EMAILS.includes(email)

    if (!isOwner) {
      return res.status(403).json({ error: 'Owner access required.' })
    }

    req.user = decoded
    next()
  } catch (err) {
    console.error('Auth verification failed:', err.message)
    return res.status(401).json({ error: 'Invalid or expired session.' })
  }
}
