import { Router } from 'express'
import prisma from '../lib/prisma.js'

const router = Router()

// GET /api/widget/feed?siteKey=xxx
// Public endpoint — no auth required
router.get('/feed', async (req, res, next) => {
  try {
    const { siteKey } = req.query
    if (!siteKey) return res.status(400).json({ error: 'siteKey is required' })

    const widget = await prisma.widgetConfig.findUnique({
      where: { siteKey },
      include: {
        publisher: { select: { id: true, name: true, slug: true } },
        streamRules: {
          where: { enabled: true },
          include: { stream: { select: { id: true, name: true, slug: true } } },
        },
      },
    })

    if (!widget || widget.status !== 'Active') {
      return res.status(404).json({ error: 'Widget not found or inactive' })
    }

    const streamIds = widget.streamRules.map((r) => r.streamId)

    // Get published looks via streams
    const looks = await prisma.look.findMany({
      where: {
        status: 'Published',
        lookStreams: streamIds.length > 0
          ? { some: { streamId: { in: streamIds } } }
          : undefined,
      },
      take: widget.maxItems,
      orderBy: { publishedAt: 'desc' },
      include: {
        celebrity: {
          select: { id: true, name: true, slug: true, image: true },
        },
        category: { select: { id: true, name: true } },
        lookProducts: {
          orderBy: { sortOrder: 'asc' },
          include: {
            product: {
              select: {
                id: true,
                title: true,
                slug: true,
                brand: true,
                price: true,
                currency: true,
                availability: true,
                affiliateUrl: true,
                images: {
                  where: { isPrimary: true },
                  select: { url: true },
                  take: 1,
                },
              },
            },
          },
        },
      },
    })

    return res.json({
      widget: {
        id: widget.id,
        name: widget.name,
        theme: widget.theme,
        layout: widget.layout,
        maxItems: widget.maxItems,
        showPrices: widget.showPrices,
        showDisclosure: widget.showDisclosure,
        showCelebNames: widget.showCelebNames,
        enableFilters: widget.enableFilters,
        enableCarousel: widget.enableCarousel,
        enableWhatsapp: widget.enableWhatsapp,
        trackClicks: widget.trackClicks,
        trackImpressions: widget.trackImpressions,
        trackViewability: widget.trackViewability,
        customTitle: widget.customTitle,
        customSubtitle: widget.customSubtitle,
        customCss: widget.customCss,
      },
      publisher: widget.publisher,
      looks,
    })
  } catch (err) {
    next(err)
  }
})

// GET /api/widget/config?siteKey=xxx
// Public endpoint — returns widget config without sensitive data
router.get('/config', async (req, res, next) => {
  try {
    const { siteKey } = req.query
    if (!siteKey) return res.status(400).json({ error: 'siteKey is required' })

    const widget = await prisma.widgetConfig.findUnique({
      where: { siteKey },
      select: {
        id: true,
        name: true,
        theme: true,
        layout: true,
        maxItems: true,
        status: true,
        showPrices: true,
        showDisclosure: true,
        showCelebNames: true,
        enableFilters: true,
        enableCarousel: true,
        enableWhatsapp: true,
        trackClicks: true,
        trackImpressions: true,
        trackViewability: true,
        customTitle: true,
        customSubtitle: true,
        customCss: true,
        publisher: {
          select: { id: true, name: true, slug: true, region: true },
        },
      },
    })

    if (!widget || widget.status !== 'Active') {
      return res.status(404).json({ error: 'Widget not found or inactive' })
    }

    return res.json(widget)
  } catch (err) {
    next(err)
  }
})

export default router
