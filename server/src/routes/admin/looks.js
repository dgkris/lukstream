import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/looks
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { celebrity, stream, status, claim, search, page = 1, limit = 20 } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where = {}

    if (celebrity) where.celebrityId = celebrity
    if (status) where.status = status
    if (claim) where.claimLevel = claim
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { shortDesc: { contains: search } },
      ]
    }
    if (stream) {
      where.lookStreams = { some: { streamId: stream } }
    }

    const [looks, total] = await Promise.all([
      prisma.look.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          celebrity: { select: { id: true, name: true, slug: true } },
          category: { select: { id: true, name: true } },
          lookStreams: { include: { stream: { select: { id: true, name: true, slug: true } } } },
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

// POST /api/admin/looks
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const { streams = [], products = [], ...data } = req.body

    const look = await prisma.look.create({
      data: {
        ...data,
        lookStreams: {
          create: streams.map((streamId) => ({ streamId })),
        },
        lookProducts: {
          create: products.map((productId, i) => ({ productId, sortOrder: i })),
        },
      },
      include: {
        celebrity: { select: { id: true, name: true } },
        category: { select: { id: true, name: true } },
        lookStreams: { include: { stream: { select: { id: true, name: true } } } },
        lookProducts: { include: { product: true } },
      },
    })
    return res.status(201).json(look)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/looks/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const look = await prisma.look.findUnique({
      where: { id: req.params.id },
      include: {
        celebrity: true,
        category: true,
        lookStreams: { include: { stream: true } },
        lookProducts: {
          orderBy: { sortOrder: 'asc' },
          include: {
            product: {
              include: {
                seller: { select: { id: true, name: true } },
                images: { where: { isPrimary: true } },
              },
            },
          },
        },
      },
    })
    if (!look) return res.status(404).json({ error: 'Look not found' })
    return res.json(look)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/looks/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const { streams, products, ...data } = req.body

    const look = await prisma.look.update({
      where: { id: req.params.id },
      data,
    })

    if (streams !== undefined) {
      await prisma.lookStream.deleteMany({ where: { lookId: req.params.id } })
      if (streams.length > 0) {
        await prisma.lookStream.createMany({
          data: streams.map((streamId) => ({ lookId: req.params.id, streamId })),
        })
      }
    }

    if (products !== undefined) {
      await prisma.lookProduct.deleteMany({ where: { lookId: req.params.id } })
      if (products.length > 0) {
        await prisma.lookProduct.createMany({
          data: products.map((productId, i) => ({ lookId: req.params.id, productId, sortOrder: i })),
        })
      }
    }

    const updated = await prisma.look.findUnique({
      where: { id: req.params.id },
      include: {
        celebrity: { select: { id: true, name: true } },
        category: { select: { id: true, name: true } },
        lookStreams: { include: { stream: { select: { id: true, name: true } } } },
        lookProducts: {
          orderBy: { sortOrder: 'asc' },
          include: { product: { include: { images: { where: { isPrimary: true } } } } },
        },
      },
    })

    return res.json(updated)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/looks/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.look.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/looks/:id/publish
router.post('/:id/publish', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const look = await prisma.look.update({
      where: { id: req.params.id },
      data: { status: 'Published', publishedAt: new Date() },
    })
    return res.json(look)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/looks/:id/unpublish
router.post('/:id/unpublish', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const look = await prisma.look.update({
      where: { id: req.params.id },
      data: { status: 'Draft' },
    })
    return res.json(look)
  } catch (err) {
    next(err)
  }
})

export default router
