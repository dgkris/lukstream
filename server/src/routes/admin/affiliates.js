import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

function maskSecret(val) {
  if (!val) return null
  if (val.length <= 4) return '****'
  return '****' + val.slice(-4)
}

function maskProvider(provider) {
  if (!provider) return provider
  return {
    ...provider,
    apiKey: maskSecret(provider.apiKey),
    apiSecret: maskSecret(provider.apiSecret),
    postbackSecret: maskSecret(provider.postbackSecret),
  }
}

// GET /api/admin/affiliates
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { search, status, type } = req.query
    const where = {}
    if (search) where.name = { contains: search }
    if (status) where.status = status
    if (type) where.type = type

    const providers = await prisma.affiliateProvider.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { merchants: true } } },
    })
    return res.json(providers.map(maskProvider))
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/affiliates
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const provider = await prisma.affiliateProvider.create({ data: req.body })
    return res.status(201).json(maskProvider(provider))
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/affiliates/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const provider = await prisma.affiliateProvider.findUnique({
      where: { id: req.params.id },
      include: {
        merchants: true,
        _count: { select: { merchants: true, conversionEvents: true } },
      },
    })
    if (!provider) return res.status(404).json({ error: 'Affiliate provider not found' })
    return res.json(maskProvider(provider))
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/affiliates/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    // Don't overwrite secrets if masked values are passed back
    const data = { ...req.body }
    if (data.apiKey && data.apiKey.startsWith('****')) delete data.apiKey
    if (data.apiSecret && data.apiSecret.startsWith('****')) delete data.apiSecret
    if (data.postbackSecret && data.postbackSecret.startsWith('****')) delete data.postbackSecret

    const provider = await prisma.affiliateProvider.update({
      where: { id: req.params.id },
      data,
    })
    return res.json(maskProvider(provider))
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/affiliates/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.affiliateProvider.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

export default router
