import { Router } from 'express'
import prisma from '../lib/prisma.js'
import { signToken } from '../lib/jwt.js'
import { comparePassword } from '../lib/hash.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        publisher: { select: { id: true, name: true, slug: true } },
        seller: { select: { id: true, name: true, slug: true } },
      },
    })

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const valid = await comparePassword(password, user.password)
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    if (user.status !== 'Active') {
      return res.status(403).json({ error: 'Account is not active' })
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    })

    const token = signToken({ id: user.id, role: user.role })

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        publisherId: user.publisherId,
        sellerId: user.sellerId,
        publisher: user.publisher,
        seller: user.seller,
      },
    })
  } catch (err) {
    next(err)
  }
})

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  return res.status(200).json({ message: 'Logged out' })
})

// GET /api/auth/me
router.get('/me', authenticate, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        publisher: true,
        seller: true,
      },
    })
    const { password, ...safeUser } = user
    return res.json(safeUser)
  } catch (err) {
    next(err)
  }
})

export default router
