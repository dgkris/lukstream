import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/settings
router.get('/', authenticate, async (req, res, next) => {
  try {
    const settings = await prisma.setting.findMany()
    const map = {}
    settings.forEach((s) => {
      map[s.key] = s.value
    })
    return res.json(map)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/settings
router.put('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const updates = req.body // { key: value, key2: value2, ... }

    await Promise.all(
      Object.entries(updates).map(([key, value]) =>
        prisma.setting.upsert({
          where: { key },
          update: { value: String(value) },
          create: { key, value: String(value) },
        })
      )
    )

    const settings = await prisma.setting.findMany()
    const map = {}
    settings.forEach((s) => {
      map[s.key] = s.value
    })
    return res.json(map)
  } catch (err) {
    next(err)
  }
})

export default router
