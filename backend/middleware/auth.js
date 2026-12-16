import crypto from 'node:crypto'
import User from '../models/User.js'

const secret = () => process.env.AUTH_SECRET

export function createToken(userId) {
  if (!secret()) throw new Error('Set AUTH_SECRET in backend/.env before using authentication')
  const payload = Buffer.from(JSON.stringify({ sub: userId, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString('base64url')
  const signature = crypto.createHmac('sha256', secret()).update(payload).digest('base64url')
  return `${payload}.${signature}`
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, '')
    if (!token || !secret()) return res.status(401).json({ error: 'Please sign in to continue' })
    const [payload, signature] = token.split('.')
    if (!payload || !signature) return res.status(401).json({ error: 'Invalid session' })
    const expected = crypto.createHmac('sha256', secret()).update(payload).digest()
    const supplied = Buffer.from(signature, 'base64url')
    if (expected.length !== supplied.length || !crypto.timingSafeEqual(expected, supplied)) return res.status(401).json({ error: 'Invalid session' })
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString())
    if (!data.sub || data.exp < Date.now()) return res.status(401).json({ error: 'Session expired. Please sign in again.' })
    req.user = await User.findById(data.sub).select('_id name email')
    if (!req.user) return res.status(401).json({ error: 'Account no longer exists' })
    next()
  } catch { return res.status(401).json({ error: 'Invalid session' }) }
}
