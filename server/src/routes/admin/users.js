import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { hashPassword } from '../../lib/hash.js'
import { authenticate, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

function sanitize(user) {
  if (!user) return user
  const { password, ...safe } = user
  return safe
}

// GET /api/admin/users
router.get('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const { search, role, status } = req.query
    const where = {}

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
      ]
    }
    if (role) where.role = role
    if (status) where.status = status

    const users = await prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        publisher: { select: { id: true, name: true } },
        seller: { select: { id: true, name: true } },
      },
    })

    return res.json(users.map(sanitize))
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/users
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const { password, ...data } = req.body
    if (!password) return res.status(400).json({ error: 'Password is required' })

    const hashed = await hashPassword(password)
    const user = await prisma.user.create({
      data: { ...data, password: hashed },
      include: {
        publisher: { select: { id: true, name: true } },
        seller: { select: { id: true, name: true } },
      },
    })
    return res.status(201).json(sanitize(user))
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/users/:id
router.get('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      include: {
        publisher: true,
        seller: true,
        auditLogs: { orderBy: { createdAt: 'desc' }, take: 10 },
      },
    })
    if (!user) return res.status(404).json({ error: 'User not found' })
    return res.json(sanitize(user))
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/users/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const { password, ...data } = req.body
    const updateData = { ...data }

    if (password) {
      updateData.password = await hashPassword(password)
    }

    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: updateData,
      include: {
        publisher: { select: { id: true, name: true } },
        seller: { select: { id: true, name: true } },
      },
    })
    return res.json(sanitize(user))
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/users/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' })
    }
    await prisma.user.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/users/:id/activate
router.post('/:id/activate', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { status: 'Active' },
    })
    return res.json(sanitize(user))
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/users/:id/deactivate
router.post('/:id/deactivate', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { status: 'Inactive' },
    })
    return res.json(sanitize(user))
  } catch (err) {
    next(err)
  }
})

export default router
