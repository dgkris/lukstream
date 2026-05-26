import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/merchants
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { search, status, region } = req.query
    const where = {}
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { slug: { contains: search } },
      ]
    }
    if (status) where.status = status
    if (region) where.region = region

    const merchants = await prisma.merchant.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        affiliateProvider: { select: { id: true, name: true, type: true } },
        _count: { select: { products: true } },
      },
    })
    return res.json(merchants)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/merchants
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const merchant = await prisma.merchant.create({
      data: req.body,
      include: { affiliateProvider: { select: { id: true, name: true, type: true } } },
    })
    return res.status(201).json(merchant)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/merchants/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const merchant = await prisma.merchant.findUnique({
      where: { id: req.params.id },
      include: {
        affiliateProvider: true,
        products: {
          take: 20,
          orderBy: { createdAt: 'desc' },
        },
        _count: { select: { products: true } },
      },
    })
    if (!merchant) return res.status(404).json({ error: 'Merchant not found' })
    return res.json(merchant)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/merchants/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const merchant = await prisma.merchant.update({
      where: { id: req.params.id },
      data: req.body,
    })
    return res.json(merchant)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/merchants/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.merchant.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

export default router
