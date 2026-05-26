import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

const HEALTH_ISSUES = ['BROKEN_LINK', 'IMAGE_BROKEN', 'OUT_OF_STOCK', 'AFFILIATE_LINK_INVALID']

// GET /api/admin/products
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const {
      search,
      status,
      approval,
      health,
      seller,
      merchant,
      category,
      stream,
      page = 1,
      limit = 20,
    } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where = {}

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { brand: { contains: search } },
        { slug: { contains: search } },
      ]
    }
    if (status) where.status = status
    if (approval) where.approval = approval
    if (health) where.health = health
    if (seller) where.sellerId = seller
    if (merchant) where.merchantId = merchant
    if (category) where.categoryId = category
    if (stream) {
      where.productStreams = { some: { streamId: stream } }
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          seller: { select: { id: true, name: true } },
          merchant: { select: { id: true, name: true } },
          category: { select: { id: true, name: true } },
          images: { where: { isPrimary: true } },
          _count: { select: { productStreams: true, lookProducts: true } },
        },
      }),
      prisma.product.count({ where }),
    ])

    return res.json({ products, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/products
router.post('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { streams = [], images = [], ...data } = req.body

    const product = await prisma.product.create({
      data: {
        ...data,
        productStreams: {
          create: streams.map((streamId) => ({ streamId })),
        },
        images: {
          create: images.map((img, i) => ({
            url: img.url,
            isPrimary: i === 0,
            sortOrder: i,
          })),
        },
      },
      include: {
        seller: { select: { id: true, name: true } },
        merchant: { select: { id: true, name: true } },
        images: true,
      },
    })
    return res.status(201).json(product)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/products/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: {
        seller: true,
        merchant: true,
        category: true,
        images: { orderBy: { sortOrder: 'asc' } },
        productStreams: { include: { stream: { select: { id: true, name: true } } } },
        healthChecks: { orderBy: { checkedAt: 'desc' }, take: 5 },
        _count: { select: { lookProducts: true, conversions: true } },
      },
    })
    if (!product) return res.status(404).json({ error: 'Product not found' })
    return res.json(product)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/products/:id
router.put('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { streams, images, ...data } = req.body

    const product = await prisma.product.update({
      where: { id: req.params.id },
      data,
    })

    if (streams !== undefined) {
      await prisma.productStream.deleteMany({ where: { productId: req.params.id } })
      if (streams.length > 0) {
        await prisma.productStream.createMany({
          data: streams.map((streamId) => ({ productId: req.params.id, streamId })),
        })
      }
    }

    const updated = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: {
        seller: { select: { id: true, name: true } },
        merchant: { select: { id: true, name: true } },
        images: { orderBy: { sortOrder: 'asc' } },
      },
    })

    return res.json(updated)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/products/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.product.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/products/:id/approve
router.post('/:id/approve', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: { approval: 'Approved', status: 'Active' },
    })
    return res.json(product)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/products/:id/reject
router.post('/:id/reject', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: { approval: 'Rejected' },
    })
    return res.json(product)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/products/:id/pause
router.post('/:id/pause', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: { status: 'Paused' },
    })
    return res.json(product)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/products/:id/health-check
router.post('/:id/health-check', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({ where: { id: req.params.id } })
    if (!product) return res.status(404).json({ error: 'Product not found' })

    // Mock health check: 70% chance healthy
    const rand = Math.random()
    let status, detail, health

    if (rand < 0.7) {
      status = 'HEALTHY'
      health = 'Healthy'
      detail = 'All checks passed'
    } else {
      const issue = HEALTH_ISSUES[Math.floor(Math.random() * HEALTH_ISSUES.length)]
      status = issue
      health = issue.replace(/_/g, ' ').toLowerCase().replace(/^\w/, (c) => c.toUpperCase())
      detail = `Mock health check detected: ${issue}`
    }

    const [healthCheck] = await Promise.all([
      prisma.productHealthCheck.create({
        data: { productId: product.id, status, detail },
      }),
      prisma.product.update({
        where: { id: product.id },
        data: { health },
      }),
    ])

    return res.json({ healthCheck, health, status })
  } catch (err) {
    next(err)
  }
})

export default router
