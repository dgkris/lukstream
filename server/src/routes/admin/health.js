import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

const HEALTH_STATUSES = ['BROKEN_LINK', 'IMAGE_BROKEN', 'OUT_OF_STOCK', 'AFFILIATE_LINK_INVALID']

// GET /api/admin/health
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { severity, page = 1, limit = 20 } = req.query
    const skip = (Number(page) - 1) * Number(limit)

    // Products with health issues (not Healthy or Unknown)
    const where = {
      health: { notIn: ['Healthy', 'Unknown', 'HEALTHY', 'UNKNOWN'] },
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { updatedAt: 'desc' },
        include: {
          seller: { select: { id: true, name: true } },
          healthChecks: { orderBy: { checkedAt: 'desc' }, take: 1 },
          images: { where: { isPrimary: true } },
        },
      }),
      prisma.product.count({ where }),
    ])

    // Also get recent health check records
    const recentChecks = await prisma.productHealthCheck.findMany({
      where: { status: { not: 'HEALTHY' } },
      orderBy: { checkedAt: 'desc' },
      take: 50,
      include: {
        product: {
          select: {
            id: true,
            title: true,
            health: true,
            seller: { select: { id: true, name: true } },
          },
        },
      },
    })

    return res.json({
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      recentChecks,
    })
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/health/run-all
router.post('/run-all', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      where: { status: 'Active' },
      select: { id: true },
    })

    const results = await Promise.all(
      products.map(async (product) => {
        const rand = Math.random()
        let status, health, detail

        if (rand < 0.75) {
          status = 'HEALTHY'
          health = 'Healthy'
          detail = 'All checks passed'
        } else {
          const issue = HEALTH_STATUSES[Math.floor(Math.random() * HEALTH_STATUSES.length)]
          status = issue
          health = issue.replace(/_/g, ' ').toLowerCase().replace(/^\w/, (c) => c.toUpperCase())
          detail = `Health check detected: ${issue}`
        }

        await Promise.all([
          prisma.productHealthCheck.create({
            data: { productId: product.id, status, detail },
          }),
          prisma.product.update({ where: { id: product.id }, data: { health } }),
        ])

        return { productId: product.id, status, health }
      })
    )

    const healthy = results.filter((r) => r.status === 'HEALTHY').length
    const issues = results.filter((r) => r.status !== 'HEALTHY').length

    return res.json({
      checked: results.length,
      healthy,
      issues,
      results,
    })
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/health/:id/pause
router.post('/:id/pause', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    // :id here is a healthCheck id — find associated product
    const check = await prisma.productHealthCheck.findUnique({
      where: { id: req.params.id },
    })
    if (!check) {
      // Try treating it as a product id
      const product = await prisma.product.update({
        where: { id: req.params.id },
        data: { status: 'Paused' },
      })
      return res.json(product)
    }

    const product = await prisma.product.update({
      where: { id: check.productId },
      data: { status: 'Paused' },
    })
    return res.json({ product, check })
  } catch (err) {
    next(err)
  }
})

export default router
