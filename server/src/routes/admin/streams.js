import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/streams
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { search, status } = req.query
    const where = {}
    if (search) {
      where.OR = [{ name: { contains: search } }, { slug: { contains: search } }]
    }
    if (status) where.status = status

    const streams = await prisma.stream.findMany({
      where,
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: { select: { productStreams: true, lookStreams: true, publisherRules: true } },
      },
    })
    return res.json(streams)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/streams
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const stream = await prisma.stream.create({ data: req.body })
    return res.status(201).json(stream)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/streams/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const stream = await prisma.stream.findUnique({
      where: { id: req.params.id },
      include: {
        publisherRules: { include: { publisher: { select: { id: true, name: true } } } },
        _count: { select: { productStreams: true, lookStreams: true } },
      },
    })
    if (!stream) return res.status(404).json({ error: 'Stream not found' })
    return res.json(stream)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/streams/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const stream = await prisma.stream.update({
      where: { id: req.params.id },
      data: req.body,
    })
    return res.json(stream)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/streams/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.stream.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/streams/:id/products
router.get('/:id/products', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query
    const skip = (Number(page) - 1) * Number(limit)

    const [productStreams, total] = await Promise.all([
      prisma.productStream.findMany({
        where: { streamId: req.params.id },
        skip,
        take: Number(limit),
        include: {
          product: {
            include: {
              seller: { select: { id: true, name: true } },
              images: { where: { isPrimary: true } },
            },
          },
        },
      }),
      prisma.productStream.count({ where: { streamId: req.params.id } }),
    ])

    return res.json({
      products: productStreams.map((ps) => ps.product),
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    })
  } catch (err) {
    next(err)
  }
})

export default router
