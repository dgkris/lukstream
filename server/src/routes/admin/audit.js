import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/audit
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { actor, action, entity, search, dateFrom, dateTo, page = 1, limit = 50 } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where = {}

    if (actor) where.actorId = actor
    if (action) where.action = action
    if (entity) where.entityType = entity
    if (dateFrom) where.createdAt = { ...where.createdAt, gte: new Date(dateFrom) }
    if (dateTo) where.createdAt = { ...where.createdAt, lte: new Date(dateTo) }
    if (search) {
      where.OR = [
        { actorName: { contains: search } },
        { entityType: { contains: search } },
        { entityId: { contains: search } },
      ]
    }

    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          actor: { select: { id: true, name: true, email: true, role: true } },
        },
      }),
      prisma.auditLog.count({ where }),
    ])

    return res.json({ logs, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
  } catch (err) {
    next(err)
  }
})

export default router
