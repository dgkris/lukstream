import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/publishers
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { search, status, region, sort = 'createdAt' } = req.query

    const where = {}
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { slug: { contains: search } },
        { contactEmail: { contains: search } },
      ]
    }
    if (status) where.status = status
    if (region) where.region = region

    const publishers = await prisma.publisher.findMany({
      where,
      orderBy: { [sort]: 'desc' },
      include: {
        domains: true,
        _count: { select: { widgets: true, users: true, events: true } },
      },
    })

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

    const enriched = await Promise.all(
      publishers.map(async (pub) => {
        const [impressions, clicks, conversions] = await Promise.all([
          prisma.event.count({
            where: { publisherId: pub.id, type: 'IMPRESSION', occurredAt: { gte: thirtyDaysAgo } },
          }),
          prisma.event.count({
            where: { publisherId: pub.id, type: 'PRODUCT_CLICK', occurredAt: { gte: thirtyDaysAgo } },
          }),
          prisma.conversionEvent.count({
            where: { publisherId: pub.id, receivedAt: { gte: thirtyDaysAgo } },
          }),
        ])
        return { ...pub, analytics: { impressions, clicks, conversions } }
      })
    )

    return res.json(enriched)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/publishers
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const { domains, ...data } = req.body
    const publisher = await prisma.publisher.create({
      data: {
        ...data,
        domains: domains
          ? { create: domains.map((d) => ({ domain: d, verified: false })) }
          : undefined,
      },
      include: { domains: true },
    })
    return res.status(201).json(publisher)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/publishers/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const publisher = await prisma.publisher.findUnique({
      where: { id: req.params.id },
      include: {
        domains: true,
        widgets: true,
        streamRules: { include: { stream: true } },
        _count: { select: { users: true, events: true } },
      },
    })
    if (!publisher) return res.status(404).json({ error: 'Publisher not found' })

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    const [impressions, clicks, conversions, revenue] = await Promise.all([
      prisma.event.count({
        where: { publisherId: publisher.id, type: 'IMPRESSION', occurredAt: { gte: thirtyDaysAgo } },
      }),
      prisma.event.count({
        where: { publisherId: publisher.id, type: 'PRODUCT_CLICK', occurredAt: { gte: thirtyDaysAgo } },
      }),
      prisma.conversionEvent.count({
        where: { publisherId: publisher.id, receivedAt: { gte: thirtyDaysAgo } },
      }),
      prisma.conversionEvent.aggregate({
        where: { publisherId: publisher.id, receivedAt: { gte: thirtyDaysAgo } },
        _sum: { saleAmount: true },
      }),
    ])

    return res.json({
      ...publisher,
      analytics: { impressions, clicks, conversions, revenue: revenue._sum.saleAmount || 0 },
    })
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/publishers/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const { domains, ...data } = req.body
    const publisher = await prisma.publisher.update({
      where: { id: req.params.id },
      data,
      include: { domains: true },
    })
    return res.json(publisher)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/publishers/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.publisher.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/publishers/:id/pause
router.post('/:id/pause', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const publisher = await prisma.publisher.update({
      where: { id: req.params.id },
      data: { status: 'Paused' },
    })
    return res.json(publisher)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/publishers/:id/activate
router.post('/:id/activate', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const publisher = await prisma.publisher.update({
      where: { id: req.params.id },
      data: { status: 'Active' },
    })
    return res.json(publisher)
  } catch (err) {
    next(err)
  }
})

export default router
