import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

function buildTree(categories) {
  const map = {}
  const roots = []

  categories.forEach((cat) => {
    map[cat.id] = { ...cat, children: [] }
  })

  categories.forEach((cat) => {
    if (cat.parentId && map[cat.parentId]) {
      map[cat.parentId].children.push(map[cat.id])
    } else if (!cat.parentId) {
      roots.push(map[cat.id])
    }
  })

  return roots
}

// GET /api/admin/categories
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { tree, search } = req.query
    const where = {}
    if (search) where.name = { contains: search }

    const categories = await prisma.category.findMany({
      where,
      orderBy: { name: 'asc' },
      include: { _count: { select: { products: true, looks: true } } },
    })

    if (tree === 'true') {
      return res.json(buildTree(categories))
    }
    return res.json(categories)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/categories
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const category = await prisma.category.create({ data: req.body })
    return res.status(201).json(category)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/categories/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.params.id },
      include: {
        parent: true,
        children: true,
        _count: { select: { products: true, looks: true } },
      },
    })
    if (!category) return res.status(404).json({ error: 'Category not found' })
    return res.json(category)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/categories/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const category = await prisma.category.update({
      where: { id: req.params.id },
      data: req.body,
    })
    return res.json(category)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/categories/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.category.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

export default router
