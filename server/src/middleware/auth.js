import { verifyToken } from '../lib/jwt.js'
import prisma from '../lib/prisma.js'

export async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization header' })
    }
    const token = header.slice(7)
    const payload = verifyToken(token)
    const user = await prisma.user.findUnique({ where: { id: payload.id } })
    if (!user || user.status !== 'Active') {
      return res.status(401).json({ error: 'User not found or inactive' })
    }
    req.user = user
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' })
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' })
    }
    next()
  }
}

export const requireAdmin = requireRole('SUPER_ADMIN', 'EDITOR', 'ANALYST')
export const requireSuperAdmin = requireRole('SUPER_ADMIN')
