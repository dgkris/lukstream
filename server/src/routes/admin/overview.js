import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin } from '../../middleware/auth.js'

const router = Router()

router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

    const [
      publishersTotal,
      publishersActive,
      widgetsTotal,
      widgetsActive,
      sellersTotal,
      sellersActive,
      productsTotal,
      productsActive,
      impressionsTotal,
      impressions30d,
      clicks30d,
      conversionsTotal,
      conversions30d,
      revenue30d,
      brokenProducts,
      pendingApprovals,
    ] = await Promise.all([
      prisma.publisher.count(),
      prisma.publisher.count({ where: { status: 'Active' } }),
      prisma.widgetConfig.count(),
      prisma.widgetConfig.count({ where: { status: 'Active' } }),
      prisma.seller.count(),
      prisma.seller.count({ where: { status: 'Active' } }),
      prisma.product.count(),
      prisma.product.count({ where: { status: 'Active' } }),
      prisma.event.count({ where: { type: 'IMPRESSION' } }),
      prisma.event.count({
        where: { type: 'IMPRESSION', occurredAt: { gte: thirtyDaysAgo } },
      }),
      prisma.event.count({
        where: { type: 'PRODUCT_CLICK', occurredAt: { gte: thirtyDaysAgo } },
      }),
      prisma.conversionEvent.count(),
      prisma.conversionEvent.count({
        where: { receivedAt: { gte: thirtyDaysAgo } },
      }),
      prisma.conversionEvent.aggregate({
        where: { receivedAt: { gte: thirtyDaysAgo } },
        _sum: { saleAmount: true },
      }),
      prisma.product.count({
        where: { health: { notIn: ['Healthy', 'Unknown', 'HEALTHY', 'UNKNOWN'] } },
      }),
      prisma.product.count({ where: { approval: 'Pending' } }),
    ])

    // Build 30-day timeseries
    const days = []
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(now.getDate() - i)
      const dateStr = d.toISOString().slice(0, 10)
      const dayStart = new Date(dateStr + 'T00:00:00.000Z')
      const dayEnd = new Date(dateStr + 'T23:59:59.999Z')

      const [dayImpressions, dayClicks, dayCvs, dayRevenue] = await Promise.all([
        prisma.event.count({
          where: { type: 'IMPRESSION', occurredAt: { gte: dayStart, lte: dayEnd } },
        }),
        prisma.event.count({
          where: { type: 'PRODUCT_CLICK', occurredAt: { gte: dayStart, lte: dayEnd } },
        }),
        prisma.conversionEvent.count({
          where: { receivedAt: { gte: dayStart, lte: dayEnd } },
        }),
        prisma.conversionEvent.aggregate({
          where: { receivedAt: { gte: dayStart, lte: dayEnd } },
          _sum: { saleAmount: true },
        }),
      ])

      days.push({
        date: dateStr,
        impressions: dayImpressions,
        clicks: dayClicks,
        conversions: dayCvs,
        revenue: dayRevenue._sum.saleAmount || 0,
      })
    }

    return res.json({
      publishers: { total: publishersTotal, active: publishersActive },
      widgets: { total: widgetsTotal, active: widgetsActive },
      sellers: { total: sellersTotal, active: sellersActive },
      products: { total: productsTotal, active: productsActive },
      impressions: { total: impressionsTotal, last30d: impressions30d },
      clicks: { last30d: clicks30d },
      conversions: { total: conversionsTotal, last30d: conversions30d },
      revenue: { last30d: revenue30d._sum.saleAmount || 0 },
      brokenProducts,
      pendingApprovals,
      timeseries: days,
    })
  } catch (err) {
    next(err)
  }
})

export default router
