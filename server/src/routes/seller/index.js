import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireRole } from '../../middleware/auth.js'

const router = Router()

const requireSeller = requireRole('SELLER_ADMIN', 'SUPER_ADMIN', 'EDITOR')

function getSellerId(req) {
  return req.user.sellerId
}

// GET /api/seller/dashboard
router.get('/dashboard', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated with this account' })

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

    const [seller, totalProducts, activeProducts, pendingProducts, conversions, revenueAgg, healthIssues] =
      await Promise.all([
        prisma.seller.findUnique({
          where: { id: sellerId },
        }),
        prisma.product.count({ where: { sellerId } }),
        prisma.product.count({ where: { sellerId, status: 'Active' } }),
        prisma.product.count({ where: { sellerId, approval: 'Pending' } }),
        prisma.conversionEvent.count({
          where: { sellerId, receivedAt: { gte: thirtyDaysAgo } },
        }),
        prisma.conversionEvent.aggregate({
          where: { sellerId, receivedAt: { gte: thirtyDaysAgo } },
          _sum: { saleAmount: true },
        }),
        prisma.product.count({
          where: { sellerId, health: { notIn: ['Healthy', 'Unknown', 'HEALTHY', 'UNKNOWN'] } },
        }),
      ])

    if (!seller) return res.status(404).json({ error: 'Seller not found' })

    return res.json({
      seller,
      metrics: {
        totalProducts,
        activeProducts,
        pendingProducts,
        conversions,
        revenue: revenueAgg._sum.saleAmount || 0,
        healthIssues,
      },
    })
  } catch (err) {
    next(err)
  }
})

// GET /api/seller/products
router.get('/products', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated' })

    const { search, status, approval, health, page = 1, limit = 20 } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where = { sellerId }

    if (search) where.title = { contains: search }
    if (status) where.status = status
    if (approval) where.approval = approval
    if (health) where.health = health

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          images: { where: { isPrimary: true } },
          category: { select: { id: true, name: true } },
          _count: { select: { productStreams: true } },
        },
      }),
      prisma.product.count({ where }),
    ])

    return res.json({ products, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
  } catch (err) {
    next(err)
  }
})

// POST /api/seller/products
router.post('/products', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated' })

    const { images = [], ...data } = req.body
    const product = await prisma.product.create({
      data: {
        ...data,
        sellerId,
        approval: 'Pending',
        status: 'Pending',
        images: {
          create: images.map((img, i) => ({
            url: img.url || img,
            isPrimary: i === 0,
            sortOrder: i,
          })),
        },
      },
      include: { images: true, category: { select: { id: true, name: true } } },
    })
    return res.status(201).json(product)
  } catch (err) {
    next(err)
  }
})

// PUT /api/seller/products/:id
router.put('/products/:id', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated' })

    // Ensure product belongs to this seller
    const existing = await prisma.product.findUnique({ where: { id: req.params.id } })
    if (!existing || existing.sellerId !== sellerId) {
      return res.status(403).json({ error: 'Not authorized to update this product' })
    }

    const { approval, status, images, sellerId: _sid, ...data } = req.body
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data,
      include: { images: true },
    })
    return res.json(product)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/seller/products/:id
router.delete('/products/:id', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated' })

    const existing = await prisma.product.findUnique({ where: { id: req.params.id } })
    if (!existing || existing.sellerId !== sellerId) {
      return res.status(403).json({ error: 'Not authorized to delete this product' })
    }

    await prisma.product.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// GET /api/seller/analytics
router.get('/analytics', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated' })

    const { dateFrom, dateTo } = req.query
    const cvWhere = { sellerId }
    if (dateFrom) cvWhere.receivedAt = { ...cvWhere.receivedAt, gte: new Date(dateFrom) }
    if (dateTo) cvWhere.receivedAt = { ...cvWhere.receivedAt, lte: new Date(dateTo) }

    const [conversions, revenueAgg, topProducts] = await Promise.all([
      prisma.conversionEvent.count({ where: cvWhere }),
      prisma.conversionEvent.aggregate({ where: cvWhere, _sum: { saleAmount: true } }),
      prisma.conversionEvent.groupBy({
        by: ['productId'],
        where: { ...cvWhere, productId: { not: null } },
        _count: { id: true },
        _sum: { saleAmount: true },
        orderBy: { _count: { id: 'desc' } },
        take: 10,
      }),
    ])

    const topProductDetails = await Promise.all(
      topProducts.map(async (tp) => {
        const product = await prisma.product.findUnique({
          where: { id: tp.productId },
          select: { id: true, title: true, price: true },
        })
        return { product, conversions: tp._count.id, revenue: tp._sum.saleAmount || 0 }
      })
    )

    return res.json({
      totals: { conversions, revenue: revenueAgg._sum.saleAmount || 0 },
      topProducts: topProductDetails.filter((p) => p.product),
    })
  } catch (err) {
    next(err)
  }
})

// GET /api/seller/health-checks
router.get('/health-checks', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated' })

    const products = await prisma.product.findMany({
      where: {
        sellerId,
        health: { notIn: ['Healthy', 'Unknown', 'HEALTHY', 'UNKNOWN'] },
      },
      include: {
        healthChecks: { orderBy: { checkedAt: 'desc' }, take: 1 },
        images: { where: { isPrimary: true } },
      },
    })

    return res.json(products)
  } catch (err) {
    next(err)
  }
})

// GET /api/seller/settings
router.get('/settings', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated' })

    const seller = await prisma.seller.findUnique({ where: { id: sellerId } })
    if (!seller) return res.status(404).json({ error: 'Seller not found' })
    return res.json(seller)
  } catch (err) {
    next(err)
  }
})

// PUT /api/seller/settings
router.put('/settings', authenticate, requireSeller, async (req, res, next) => {
  try {
    const sellerId = getSellerId(req)
    if (!sellerId) return res.status(403).json({ error: 'No seller associated' })

    const { contactPerson, email, phone, website, notes } = req.body
    const seller = await prisma.seller.update({
      where: { id: sellerId },
      data: { contactPerson, email, phone, website, commissionNotes: notes },
    })
    return res.json(seller)
  } catch (err) {
    next(err)
  }
})

export default router
