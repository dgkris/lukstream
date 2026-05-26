import { Router } from 'express'
import prisma from '../lib/prisma.js'

const router = Router()

// POST /api/events/batch
// Public endpoint — no auth required
// Accept array of events and insert into Event table
router.post('/batch', async (req, res, next) => {
  try {
    const events = req.body
    if (!Array.isArray(events) || events.length === 0) {
      return res.status(400).json({ error: 'events must be a non-empty array' })
    }

    // Resolve publisherId from siteKey if not provided
    const siteKeyCache = new Map()

    const enriched = await Promise.all(
      events.map(async (event) => {
        let publisherId = event.publisherId

        if (!publisherId && event.siteKey) {
          if (siteKeyCache.has(event.siteKey)) {
            publisherId = siteKeyCache.get(event.siteKey)
          } else {
            const widget = await prisma.widgetConfig.findUnique({
              where: { siteKey: event.siteKey },
              select: { publisherId: true },
            })
            publisherId = widget?.publisherId || null
            siteKeyCache.set(event.siteKey, publisherId)
          }
        }

        return {
          type: event.type,
          siteKey: event.siteKey || null,
          lookId: event.lookId || null,
          productId: event.productId || null,
          publisherId: publisherId || null,
          streamId: event.streamId || null,
          widgetId: event.widgetId || null,
          visitorId: event.visitorId || null,
          sessionId: event.sessionId || null,
          domain: event.domain || null,
          pageUrl: event.pageUrl || null,
          metadata: event.metadata ? JSON.stringify(event.metadata) : null,
        }
      })
    )

    await prisma.event.createMany({ data: enriched })

    return res.status(202).json({ accepted: enriched.length })
  } catch (err) {
    next(err)
  }
})

// POST /api/events/postback
// Handle affiliate postback — create ConversionEvent
router.post('/postback', async (req, res, next) => {
  try {
    const {
      providerId,
      providerEventId,
      trackingCode,
      publisherId,
      widgetId,
      streamId,
      lookId,
      productId,
      sellerId,
      merchantId,
      orderId,
      saleAmount,
      commissionAmount,
      currency,
      status,
      rawPayload,
      occurredAt,
    } = req.body

    const conversion = await prisma.conversionEvent.create({
      data: {
        providerId: providerId || null,
        providerEventId: providerEventId || null,
        trackingCode: trackingCode || null,
        publisherId: publisherId || null,
        widgetId: widgetId || null,
        streamId: streamId || null,
        lookId: lookId || null,
        productId: productId || null,
        sellerId: sellerId || null,
        merchantId: merchantId || null,
        orderId: orderId || null,
        saleAmount: saleAmount ? Number(saleAmount) : null,
        commissionAmount: commissionAmount ? Number(commissionAmount) : null,
        currency: currency || 'INR',
        status: status || 'Pending',
        rawPayload: rawPayload ? JSON.stringify(rawPayload) : JSON.stringify(req.body),
        occurredAt: occurredAt ? new Date(occurredAt) : null,
      },
    })

    return res.status(201).json({ id: conversion.id, status: conversion.status })
  } catch (err) {
    next(err)
  }
})

export default router
