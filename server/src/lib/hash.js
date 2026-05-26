import bcrypt from 'bcryptjs'
import crypto from 'crypto'

export async function hashPassword(plain) {
  return bcrypt.hash(plain, 12)
}

export async function comparePassword(plain, hash) {
  return bcrypt.compare(plain, hash)
}

export function hashIp(ip) {
  if (!ip) return null
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 12)
}
