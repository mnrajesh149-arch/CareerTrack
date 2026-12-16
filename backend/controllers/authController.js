import crypto from 'node:crypto'
import User from '../models/User.js'
import { createToken } from '../middleware/auth.js'

const hashPassword = (password, salt = crypto.randomBytes(16).toString('hex')) => new Promise((resolve, reject) => {
  crypto.scrypt(password, salt, 64, (error, key) => error ? reject(error) : resolve(`${salt}:${key.toString('hex')}`))
})
const verifyPassword = async (password, stored) => {
  const [salt, hash] = stored.split(':')
  const candidate = Buffer.from(await hashPassword(password, salt).then(value => value.split(':')[1]), 'hex')
  const original = Buffer.from(hash, 'hex')
  return candidate.length === original.length && crypto.timingSafeEqual(candidate, original)
}
const publicUser = user => ({ id: user._id, name: user.name, email: user.email })

export async function register(req, res, next) {
  try {
    const name = String(req.body.name || '').trim()
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = req.body.password
    if (!name || name.length > 80 || !/^\S+@\S+\.\S+$/.test(email) || typeof password !== 'string' || password.length < 8 || password.length > 128) {
      return res.status(400).json({ error: 'Enter a name, valid email, and password of 8–128 characters' })
    }
    if (await User.exists({ email })) return res.status(409).json({ error: 'An account with this email already exists' })
    const user = await User.create({ name, email, passwordHash: await hashPassword(password) })
    return res.status(201).json({ token: createToken(user.id), user: publicUser(user) })
  } catch (error) { return next(error) }
}

export async function login(req, res, next) {
  try {
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = req.body.password
    const user = await User.findOne({ email }).select('+passwordHash')
    if (!user || typeof password !== 'string' || !(await verifyPassword(password, user.passwordHash))) return res.status(401).json({ error: 'Email or password is incorrect' })
    return res.json({ token: createToken(user.id), user: publicUser(user) })
  } catch (error) { return next(error) }
}

export function me(req, res) { return res.json({ user: publicUser(req.user) }) }
