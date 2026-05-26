import { Router } from 'express'
import prisma from '../../lib/prisma.js'
import { authenticate, requireAdmin } from '../../middleware/auth.js'

const router = Router()

router.get('/', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { dateFrom, dateTo, publisherId, streamId, celebrity } = req.query

    const where = {}
    if (dateFrom) where.occurredAt = { ...where.occurredAt, gte: new Date(dateFrom) }
    if (dateTo) where.occurredAt = { ...where.occurredAt, lte: new Date(dateTo) }
    if (publisherId) where.publisherId = publisherId
    if (streamId) where.streamId = streamId

    // Totals
    const [totalImpressions, totalClicks, totalPageLoads] = await Promise.all([
      prisma.event.count({ where: { ...where, type: 'IMPRESSION' } }),
      prisma.event.count({ where: { ...where, type: 'PRODUCT_CLICK' } }),
      prisma.event.count({ where: { ...where, type: 'PAGE_LOAD' } }),
    ])

    // Conversions
    const cvWhere = {}
    if (dateFrom) cvWhere.receivedAt = { ...cvWhere.receivedAt, gte: new Date(dateFrom) }
    if (dateTo) cvWhere.receivedAt = { ...cvWhere.receivedAt, lte: new Date(dateTo) }
    if (publisherId) cvWhere.publisherId = publisherId
    if (streamId) cvWhere.streamId = streamId

    const [totalConversions, revenueAgg] = await Promise.all([
      prisma.conversionEvent.count({ where: cvWhere }),
      prisma.conversionEvent.aggregate({ where: cvWhere, _sum: { saleAmount: true } }),
    ])

    // Breakdown by publisher
    const publishers = await prisma.publisher.findMany({
      select: { id: true, name: true, slug: true },
      take: 10,
    })

    const publisherBreakdown = await Promise.all(
      publishers.map(async (pub) => {
        const pubWhere = { ...where, publisherId: pub.id }
        const [impressions, clicks, conversions] = await Promise.all([
          prisma.event.count({ where: { ...pubWhere, type: 'IMPRESSION' } }),
          prisma.event.count({ where: { ...pubWhere, type: 'PRODUCT_CLICK' } }),
          prisma.conversionEvent.count({ where: { ...cvWhere, publisherId: pub.id } }),
        ])
        return { publisher: pub, impressions, clicks, conversions }
      })
    )

    // Breakdown by stream
    const streams = await prisma.stream.findMany({
      select: { id: true, name: true, slug: true },
      take: 10,
    })

    const streamBreakdown = await Promise.all(
      streams.map(async (str) => {
        const strWhere = { ...where, streamId: str.id }
        const [impressions, clicks, conversions] = await Promise.all([
          prisma.event.count({ where: { ...strWhere, type: 'IMPRESSION' } }),
          prisma.event.count({ where: { ...strWhere, type: 'PRODUCT_CLICK' } }),
          prisma.conversionEvent.count({ where: { ...cvWhere, streamId: str.id } }),
        ])
        return { stream: str, impressions, clicks, conversions }
      })
    )

    // Breakdown by URL (domain + pageUrl)
    const urlEvents = await prisma.event.groupBy({
      by: ['domain', 'pageUrl'],
      where: { ...where, type: 'IMPRESSION' },
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: 20,
    })

    // Breakdown by product
    const productEvents = await prisma.event.groupBy({
      by: ['productId'],
      where: { ...where, type: 'PRODUCT_CLICK', productId: { not: null } },
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: 10,
    })

    const productDetails = await Promise.all(
      productEvents.map(async (pe) => {
        const product = await prisma.product.findUnique({
          where: { id: pe.productId },
          select: { id: true, title: true, price: true, currency: true },
        })
        return { product, clicks: pe._count.id }
      })
    )

    return res.json({
      totals: {
        impressions: totalImpressions,
        clicks: totalClicks,
        pageLoads: totalPageLoads,
        conversions: totalConversions,
        revenue: revenueAgg._sum.saleAmount || 0,
        ctr: totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : 0,
      },
      byPublisher: publisherBreakdown.filter((p) => p.impressions > 0 || p.clicks > 0),
      byStream: streamBreakdown.filter((s) => s.impressions > 0 || s.clicks > 0),
      byUrl: urlEvents.map((u) => ({
        domain: u.domain,
        pageUrl: u.pageUrl,
        impressions: u._count.id,
      })),
      byProduct: productDetails.filter((p) => p.product),
    })
  } catch (err) {
    next(err)
  }
})

export default router
