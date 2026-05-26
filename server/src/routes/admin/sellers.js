import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/sellers
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { search, status, region } = req.query
    const where = {}
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
        { slug: { contains: search } },
      ]
    }
    if (status) where.status = status
    if (region) where.region = region

    const sellers = await prisma.seller.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { products: true, users: true } },
      },
    })
    return res.json(sellers)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/sellers
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const seller = await prisma.seller.create({ data: req.body })
    return res.status(201).json(seller)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/sellers/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const seller = await prisma.seller.findUnique({
      where: { id: req.params.id },
      include: {
        products: {
          take: 20,
          orderBy: { createdAt: 'desc' },
          include: { images: { where: { isPrimary: true } } },
        },
        _count: { select: { products: true, users: true } },
      },
    })
    if (!seller) return res.status(404).json({ error: 'Seller not found' })
    return res.json(seller)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/sellers/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const seller = await prisma.seller.update({
      where: { id: req.params.id },
      data: req.body,
    })
    return res.json(seller)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/sellers/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.seller.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/sellers/:id/activate
router.post('/:id/activate', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const seller = await prisma.seller.update({
      where: { id: req.params.id },
      data: { status: 'Active' },
    })
    return res.json(seller)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/sellers/:id/pause
router.post('/:id/pause', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const seller = await prisma.seller.update({
      where: { id: req.params.id },
      data: { status: 'Paused' },
    })
    return res.json(seller)
  } catch (err) {
    next(err)
  }
})

export default router
