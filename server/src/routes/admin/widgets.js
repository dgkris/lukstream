import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin, requireSuperAdmin } from '../../middleware/auth.js'

const router = Router()

// GET /api/admin/widgets
router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { publisherId, status } = req.query
    const where = {}
    if (publisherId) where.publisherId = publisherId
    if (status) where.status = status

    const widgets = await prisma.widgetConfig.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { publisher: { select: { id: true, name: true, slug: true } } },
    })
    return res.json(widgets)
  } catch (err) {
    next(err)
  }
})

// POST /api/admin/widgets
router.post('/', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const widget = await prisma.widgetConfig.create({
      data: req.body,
      include: { publisher: { select: { id: true, name: true, slug: true } } },
    })
    return res.status(201).json(widget)
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/widgets/:id
router.get('/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const widget = await prisma.widgetConfig.findUnique({
      where: { id: req.params.id },
      include: {
        publisher: true,
        streamRules: { include: { stream: true } },
      },
    })
    if (!widget) return res.status(404).json({ error: 'Widget not found' })
    return res.json(widget)
  } catch (err) {
    next(err)
  }
})

// PUT /api/admin/widgets/:id
router.put('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    const widget = await prisma.widgetConfig.update({
      where: { id: req.params.id },
      data: req.body,
      include: { publisher: { select: { id: true, name: true, slug: true } } },
    })
    return res.json(widget)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/admin/widgets/:id
router.delete('/:id', authenticate, requireSuperAdmin, async (req, res, next) => {
  try {
    await prisma.widgetConfig.delete({ where: { id: req.params.id } })
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
})

// GET /api/admin/widgets/:id/embed
router.get('/:id/embed', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const widget = await prisma.widgetConfig.findUnique({
      where: { id: req.params.id },
      include: { publisher: { select: { name: true, slug: true } } },
    })
    if (!widget) return res.status(404).json({ error: 'Widget not found' })

    const embedCode = `<!-- Lukstream Widget: ${widget.name} -->
<div id="lukstream-widget-${widget.siteKey}"></div>
<script>
  (function(w, d, s, k) {
    w.LukstreamConfig = w.LukstreamConfig || {};
    w.LukstreamConfig[k] = {
      siteKey: '${widget.siteKey}',
      layout: '${widget.layout}',
      theme: '${widget.theme}',
      maxItems: ${widget.maxItems}
    };
    var el = d.createElement(s);
    el.src = 'https://cdn.lukstream.com/widget.js';
    el.async = true;
    d.head.appendChild(el);
  })(window, document, 'script', '${widget.siteKey}');
</script>`

    return res.json({ embedCode, widget })
  } catch (err) {
    next(err)
  }
})

export default router
