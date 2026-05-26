import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireRole } from '../../middleware/auth.js'

const router = Router()

const requirePublisher = requireRole('PUBLISHER_ADMIN', 'SUPER_ADMIN', 'EDITOR', 'ANALYST')

function getPublisherId(req) {
  return req.user.publisherId
}

// GET /api/publisher/dashboard
router.get('/dashboard', authenticate, requirePublisher, async (req, res, next) => {
  try {
    const publisherId = getPublisherId(req)
    if (!publisherId) return res.status(403).json({ error: 'No publisher associated with this account' })

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

    const [publisher, impressions, clicks, conversions, revenueAgg, widgets, activeStreams] = await Promise.all([
      prisma.publisher.findUnique({
        where: { id: publisherId },
        include: {
          domains: true,
          _count: { select: { widgets: true } },
        },
      }),
      prisma.event.count({
        where: { publisherId, type: 'IMPRESSION', occurredAt: { gte: thirtyDaysAgo } },
      }),
      prisma.event.count({
        where: { publisherId, type: 'PRODUCT_CLICK', occurredAt: { gte: thirtyDaysAgo } },
      }),
      prisma.conversionEvent.count({
        where: { publisherId, receivedAt: { gte: thirtyDaysAgo } },
      }),
      prisma.conversionEvent.aggregate({
        where: { publisherId, receivedAt: { gte: thirtyDaysAgo } },
        _sum: { saleAmount: true },
      }),
      prisma.widgetConfig.count({ where: { publisherId, status: 'Active' } }),
      prisma.publisherStreamRule.count({ where: { publisherId, enabled: true } }),
    ])

    if (!publisher) return res.status(404).json({ error: 'Publisher not found' })

    return res.json({
      publisher,
      metrics: {
        impressions,
        clicks,
        conversions,
        revenue: revenueAgg._sum.saleAmount || 0,
        ctr: impressions > 0 ? ((clicks / impressions) * 100).toFixed(2) : 0,
        activeWidgets: widgets,
        activeStreams,
      },
    })
  } catch (err) {
    next(err)
  }
})

// GET /api/publisher/embed-code
router.get('/embed-code', authenticate, requirePublisher, async (req, res, next) => {
  try {
    const publisherId = getPublisherId(req)
    if (!publisherId) return res.status(403).json({ error: 'No publisher associated' })

    const widget = await prisma.widgetConfig.findFirst({
      where: { publisherId, status: 'Active' },
      orderBy: { createdAt: 'asc' },
    })

    if (!widget) return res.status(404).json({ error: 'No active widget found' })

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

// GET /api/publisher/streams
router.get('/streams', authenticate, requirePublisher, async (req, res, next) => {
  try {
    const publisherId = getPublisherId(req)
    if (!publisherId) return res.status(403).json({ error: 'No publisher associated' })

    const rules = await prisma.publisherStreamRule.findMany({
      where: { publisherId },
      include: { stream: true },
    })

    return res.json(rules)
  } catch (err) {
    next(err)
  }
})

// PUT /api/publisher/streams/:id
router.put('/streams/:id', authenticate, requirePublisher, async (req, res, next) => {
  try {
    const publisherId = getPublisherId(req)
    if (!publisherId) return res.status(403).json({ error: 'No publisher associated' })

    const { enabled } = req.body
    const rule = await prisma.publisherStreamRule.findFirst({
      where: { publisherId, streamId: req.params.id },
    })

    if (!rule) {
      // Create rule
      const newRule = await prisma.publisherStreamRule.create({
        data: { publisherId, streamId: req.params.id, enabled: enabled !== false },
        include: { stream: true },
      })
      return res.json(newRule)
    }

    const updated = await prisma.publisherStreamRule.update({
      where: { id: rule.id },
      data: { enabled },
      include: { stream: true },
    })
    return res.json(updated)
  } catch (err) {
    next(err)
  }
})

// GET /api/publisher/analytics
router.get('/analytics', authenticate, requirePublisher, async (req, res, next) => {
  try {
    const publisherId = getPublisherId(req)
    if (!publisherId) return res.status(403).json({ error: 'No publisher associated' })

    const { dateFrom, dateTo } = req.query
    const where = { publisherId }
    if (dateFrom) where.occurredAt = { ...where.occurredAt, gte: new Date(dateFrom) }
    if (dateTo) where.occurredAt = { ...where.occurredAt, lte: new Date(dateTo) }

    const cvWhere = { publisherId }
    if (dateFrom) cvWhere.receivedAt = { gte: new Date(dateFrom) }
    if (dateTo) cvWhere.receivedAt = { ...cvWhere.receivedAt, lte: new Date(dateTo) }

    const [impressions, clicks, conversions, revenueAgg] = await Promise.all([
      prisma.event.count({ where: { ...where, type: 'IMPRESSION' } }),
      prisma.event.count({ where: { ...where, type: 'PRODUCT_CLICK' } }),
      prisma.conversionEvent.count({ where: cvWhere }),
      prisma.conversionEvent.aggregate({ where: cvWhere, _sum: { saleAmount: true } }),
    ])

    // 30-day timeseries
    const now = new Date()
    const days = []
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(now.getDate() - i)
      const dateStr = d.toISOString().slice(0, 10)
      const dayStart = new Date(dateStr + 'T00:00:00.000Z')
      const dayEnd = new Date(dateStr + 'T23:59:59.999Z')

      const [di, dc, dcv] = await Promise.all([
        prisma.event.count({
          where: { publisherId, type: 'IMPRESSION', occurredAt: { gte: dayStart, lte: dayEnd } },
        }),
        prisma.event.count({
          where: { publisherId, type: 'PRODUCT_CLICK', occurredAt: { gte: dayStart, lte: dayEnd } },
        }),
        prisma.conversionEvent.count({
          where: { publisherId, receivedAt: { gte: dayStart, lte: dayEnd } },
        }),
      ])

      days.push({ date: dateStr, impressions: di, clicks: dc, conversions: dcv })
    }

    return res.json({
      totals: {
        impressions,
        clicks,
        conversions,
        revenue: revenueAgg._sum.saleAmount || 0,
        ctr: impressions > 0 ? ((clicks / impressions) * 100).toFixed(2) : 0,
      },
      timeseries: days,
    })
  } catch (err) {
    next(err)
  }
})

// GET /api/publisher/pages
router.get('/pages', authenticate, requirePublisher, async (req, res, next) => {
  try {
    const publisherId = getPublisherId(req)
    if (!publisherId) return res.status(403).json({ error: 'No publisher associated' })

    const urlImpressions = await prisma.event.groupBy({
      by: ['domain', 'pageUrl'],
      where: { publisherId, type: 'IMPRESSION' },
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: 50,
    })

    const urlClicks = await prisma.event.groupBy({
      by: ['domain', 'pageUrl'],
      where: { publisherId, type: 'PRODUCT_CLICK' },
      _count: { id: true },
    })

    const clickMap = {}
    urlClicks.forEach((u) => {
      clickMap[`${u.domain}::${u.pageUrl}`] = u._count.id
    })

    const pages = urlImpressions.map((u) => {
      const key = `${u.domain}::${u.pageUrl}`
      const impressions = u._count.id
      const clicks = clickMap[key] || 0
      return {
        domain: u.domain,
        pageUrl: u.pageUrl,
        impressions,
        clicks,
        ctr: impressions > 0 ? ((clicks / impressions) * 100).toFixed(2) : 0,
      }
    })

    return res.json(pages)
  } catch (err) {
    next(err)
  }
})

// GET /api/publisher/settings
router.get('/settings', authenticate, requirePublisher, async (req, res, next) => {
  try {
    const publisherId = getPublisherId(req)
    if (!publisherId) return res.status(403).json({ error: 'No publisher associated' })

    const publisher = await prisma.publisher.findUnique({
      where: { id: publisherId },
      include: { domains: true },
    })
    if (!publisher) return res.status(404).json({ error: 'Publisher not found' })
    return res.json(publisher)
  } catch (err) {
    next(err)
  }
})

// PUT /api/publisher/settings
router.put('/settings', authenticate, requirePublisher, async (req, res, next) => {
  try {
    const publisherId = getPublisherId(req)
    if (!publisherId) return res.status(403).json({ error: 'No publisher associated' })

    // Only allow updating safe fields
    const { contactName, contactEmail, website, locale, notes } = req.body
    const publisher = await prisma.publisher.update({
      where: { id: publisherId },
      data: { contactName, contactEmail, website, locale, notes },
      include: { domains: true },
    })
    return res.json(publisher)
  } catch (err) {
    next(err)
  }
})

export default router
