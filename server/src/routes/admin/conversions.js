import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/conversions
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { status, publisherId, provider, dateFrom, dateTo, page = 1, limit = 20 } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where = {}

    if (status) where.status = status
    if (publisherId) where.publisherId = publisherId
    if (provider) where.providerId = provider
    if (dateFrom) where.receivedAt = { ...where.receivedAt, gte: new Date(dateFrom) }
    if (dateTo) where.receivedAt = { ...where.receivedAt, lte: new Date(dateTo) }

    const [conversions, total] = await Promise.all([
      prisma.conversionEvent.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { receivedAt: 'desc' },
        include: {
          provider: { select: { id: true, name: true, type: true } },
          product: { select: { id: true, title: true } },
          trackingLink: { select: { id: true, code: true } },
        },
      }),
      prisma.conversionEvent.count({ where }),
    ])

    return res.json({ conversions, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/conversions
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const conversion = await prisma.conversionEvent.create({
      data: req.body,
      include: {
        provider: { select: { id: true, name: true } },
        product: { select: { id: true, title: true } },
      },
    })
    return res.status(201).json(conversion)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/conversions/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const conversion = await prisma.conversionEvent.findUnique({
      where: { id: req.params.id },
      include: {
        provider: true,
        product: true,
        trackingLink: true,
      },
    })
    if (!conversion) return res.status(404).json({ error: 'Conversion not found' })
    return res.json(conversion)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/conversions/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const { status, notes } = req.body
    const conversion = await prisma.conversionEvent.update({
      where: { id: req.params.id },
      data: { status, rawPayload: notes },
    })
    return res.json(conversion)
  } catch (err) {
    next(err)
  }
})

export default router
