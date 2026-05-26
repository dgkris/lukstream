import { Router } from 'express'
import prisma from '../lib/prisma.js'

const router = Router()

// POST /api/postbacks/:provider
router.post('/:provider', async (req, res, next) => {
  try {
    const { provider } = req.params
    const {
      click_id,
      provider_event_id,
      merchant_order_id,
      product_id,
      product_name,
      sale_amount,
      commission_amount,
      currency,
      status,
      occurred_at,
    } = req.body

    // Find affiliate provider by name/slug
    const affiliateProvider = await prisma.affiliateProvider.findFirst({
      where: {
        OR: [
          { name: { contains: provider } },
          { type: { contains: provider } },
        ],
        status: 'Active',
      },
    })

    // Find TrackingLink by click_id
    let trackingLink = null
    let publisherId = null
    let widgetId = null
    let streamId = null
    let lookId = null
    let productId = null

    if (click_id) {
      trackingLink = await prisma.trackingLink.findUnique({ where: { code: click_id } })
      if (trackingLink) {
        publisherId = trackingLink.publisherId
        widgetId = trackingLink.widgetId
        streamId = trackingLink.streamId
        lookId = trackingLink.lookId
        productId = trackingLink.productId
      }
    }

    // Try to find product by product_id if not from tracking link
    if (!productId && product_id) {
      const product = await prisma.product.findFirst({
        where: { OR: [{ id: product_id }, { slug: product_id }] },
      })
      if (product) productId = product.id
    }

    const conversionStatus = trackingLink ? (status || 'Pending') : 'Unattributed'

    const conversion = await prisma.conversionEvent.create({
      data: {
        providerId: affiliateProvider?.id || null,
        providerEventId: provider_event_id || null,
        trackingCode: trackingLink ? click_id : null,
        publisherId,
        widgetId,
        streamId,
        lookId,
        productId,
        orderId: merchant_order_id || null,
        saleAmount: sale_amount ? Number(sale_amount) : null,
        commissionAmount: commission_amount ? Number(commission_amount) : null,
        currency: currency || 'INR',
        status: conversionStatus,
        rawPayload: JSON.stringify(req.body),
        occurredAt: occurred_at ? new Date(occurred_at) : null,
      },
    })

    return res.status(200).json({
      received: true,
      conversionId: conversion.id,
      attributed: !!trackingLink,
    })
  } catch (err) {
    next(err)
  }
})

export default router
