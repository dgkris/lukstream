import { Router } from 'express'
import prisma from '../lib/prisma.js'
import { hashIp } from '../lib/hash.js'

const router = Router()

// GET /api/r/:trackingCode
router.get('/:trackingCode', async (req, res, next) => {
  try {
    const { trackingCode } = req.params
    const { page, referrer: queryReferrer } = req.query

    const link = await prisma.trackingLink.findUnique({
      where: { code: trackingCode },
    })

    if (!link) return res.status(404).json({ error: 'Tracking link not found' })

    // Hash the IP
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress
    const ipHash = hashIp(ip)

    // Update the tracking link with click data
    await prisma.trackingLink.update({
      where: { code: trackingCode },
      data: {
        clickedAt: new Date(),
        ipHash,
        userAgent: req.headers['user-agent'] || null,
        referrer: queryReferrer || req.headers['referer'] || null,
        pageUrl: page || null,
      },
    })

    // Create OUTBOUND_REDIRECT event
    await prisma.event.create({
      data: {
        type: 'OUTBOUND_REDIRECT',
        publisherId: link.publisherId || null,
        widgetId: link.widgetId || null,
        streamId: link.streamId || null,
        lookId: link.lookId || null,
        productId: link.productId || null,
        ipHash,
        userAgent: req.headers['user-agent'] || null,
        referrer: queryReferrer || req.headers['referer'] || null,
        pageUrl: page || null,
      },
    })

    // Find the destination URL from the product
    let redirectUrl = null
    if (link.productId) {
      const product = await prisma.product.findUnique({
        where: { id: link.productId },
        select: { affiliateUrl: true, productUrl: true },
      })
      redirectUrl = product?.affiliateUrl || product?.productUrl
    }

    if (!redirectUrl) {
      return res.status(404).json({ error: 'No destination URL found' })
    }

    return res.redirect(302, redirectUrl)
  } catch (err) {
    next(err)
  }
})

export default router
