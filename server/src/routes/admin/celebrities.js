import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/celebrities
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { search, status, region } = req.query
    const where = {}
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { profession: { contains: search } },
      ]
    }
    if (status) where.status = status
    if (region) where.region = region

    const celebrities = await prisma.celebrity.findMany({
      where,
      orderBy: { name: 'asc' },
      include: { _count: { select: { looks: true } } },
    })
    return res.json(celebrities)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/celebrities
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const celebrity = await prisma.celebrity.create({ data: req.body })
    return res.status(201).json(celebrity)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/celebrities/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const celebrity = await prisma.celebrity.findUnique({
      where: { id: req.params.id },
      include: { _count: { select: { looks: true } } },
    })
    if (!celebrity) return res.status(404).json({ error: 'Celebrity not found' })
    return res.json(celebrity)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/celebrities/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const celebrity = await prisma.celebrity.update({
      where: { id: req.params.id },
      data: req.body,
    })
    return res.json(celebrity)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/celebrities/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.celebrity.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/celebrities/:id/looks
router.get('/:id/looks', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where = { celebrityId: req.params.id }
    if (status) where.status = status

    const [looks, total] = await Promise.all([
      prisma.look.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          lookStreams: { include: { stream: { select: { id: true, name: true } } } },
          _count: { select: { lookProducts: true } },
        },
      }),
      prisma.look.count({ where }),
    ])

    return res.json({ looks, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
  } catch (err) {
    next(err)
  }
})

export default router
