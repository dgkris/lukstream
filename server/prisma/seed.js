import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function hashPassword(plain) {
  return bcrypt.hash(plain, 12)
}

async function main() {
  console.log('Seeding Lukstream database...')

  // ─── Categories ──────────────────────────────────────────────
  console.log('Creating categories...')
  await prisma.category.deleteMany()

  await prisma.category.create({ data: { id: 'cat-fash', name: 'Fashion', slug: 'fashion' } })
  await prisma.category.create({ data: { id: 'cat-women', name: 'Women', slug: 'women', parentId: 'cat-fash' } })
  await prisma.category.create({ data: { id: 'cat-men', name: 'Men', slug: 'men', parentId: 'cat-fash' } })
  await prisma.category.create({ data: { id: 'cat-kids', name: 'Kids', slug: 'kids', parentId: 'cat-fash' } })

  await prisma.category.createMany({
    data: [
      { id: 'cat-salwar', name: 'Salwar', slug: 'salwar', parentId: 'cat-women' },
      { id: 'cat-kurti', name: 'Kurti', slug: 'kurti', parentId: 'cat-women' },
      { id: 'cat-saree', name: 'Saree', slug: 'saree', parentId: 'cat-women' },
      { id: 'cat-jewelry', name: 'Jewelry', slug: 'jewelry', parentId: 'cat-women' },
      { id: 'cat-blouse', name: 'Blouse', slug: 'blouse', parentId: 'cat-women' },
      { id: 'cat-sandals', name: 'Sandals', slug: 'sandals', parentId: 'cat-women' },
      { id: 'cat-shirts', name: 'Shirts', slug: 'shirts', parentId: 'cat-men' },
      { id: 'cat-shoes', name: 'Shoes', slug: 'shoes', parentId: 'cat-men' },
      { id: 'cat-watches', name: 'Watches', slug: 'watches', parentId: 'cat-men' },
      { id: 'cat-mens-cas', name: 'Mens Casual', slug: 'mens-casual', parentId: 'cat-men' },
      { id: 'cat-kids-eth', name: 'Ethnicwear', slug: 'kids-ethnic', parentId: 'cat-kids' },
      { id: 'cat-fest', name: 'Festival Wear', slug: 'festival-wear' },
      { id: 'cat-wed', name: 'Wedding Guest', slug: 'wedding-guest' },
      { id: 'cat-movie', name: 'Movie Looks', slug: 'movie-looks' },
      { id: 'cat-work', name: 'Workwear', slug: 'workwear' },
      { id: 'cat-acc', name: 'Accessories', slug: 'accessories' },
    ],
  })

  // ─── Affiliate Providers ──────────────────────────────────────
  console.log('Creating affiliate providers...')
  await prisma.affiliateProvider.deleteMany()

  await prisma.affiliateProvider.createMany({
    data: [
      { id: 'ap-amz', name: 'Amazon Associates', type: 'Amazon', region: 'IN', status: 'Active', associateTag: 'lukstream-21', subIdParam: 'tag', lastSync: new Date(Date.now() - 12 * 60 * 1000) },
      { id: 'ap-imp', name: 'Impact', type: 'Network', region: 'Multi', status: 'Active', lastSync: new Date(Date.now() - 4 * 60 * 1000) },
      { id: 'ap-cj', name: 'CJ Affiliate', type: 'Network', region: 'Multi', status: 'Active', lastSync: new Date(Date.now() - 14 * 60 * 1000) },
      { id: 'ap-fk', name: 'Flipkart Affiliate', type: 'Direct', region: 'IN', status: 'Active', lastSync: new Date(Date.now() - 60 * 60 * 1000) },
      { id: 'ap-dir', name: 'Direct Merchants', type: 'Direct', region: 'IN-KL', status: 'Active', lastSync: new Date(Date.now() - 2 * 60 * 1000) },
      { id: 'ap-awn', name: 'Awin', type: 'Network', region: 'EU/Multi', status: 'Active', lastSync: new Date(Date.now() - 38 * 60 * 1000) },
    ],
  })

  // ─── Merchants ──────────────────────────────────────────────
  console.log('Creating merchants...')
  await prisma.merchant.deleteMany()

  await prisma.merchant.createMany({
    data: [
      { id: 'mer-amz', name: 'Amazon India', slug: 'amazon-india', providerId: 'ap-amz', region: 'IN', status: 'Active', website: 'https://amazon.in' },
      { id: 'mer-myn', name: 'Myntra', slug: 'myntra', providerId: 'ap-cj', region: 'IN', status: 'Active', website: 'https://myntra.com' },
      { id: 'mer-aj', name: 'Ajio', slug: 'ajio', providerId: 'ap-imp', region: 'IN', status: 'Active', website: 'https://ajio.com' },
      { id: 'mer-fk', name: 'Flipkart', slug: 'flipkart', providerId: 'ap-fk', region: 'IN', status: 'Active', website: 'https://flipkart.com' },
      { id: 'mer-ang', name: 'Angadi Boutique Direct', slug: 'angadi-boutique-direct', providerId: 'ap-dir', region: 'IN-KL', status: 'Active', website: 'https://angadiboutique.com' },
      { id: 'mer-ets', name: 'Etsy', slug: 'etsy', providerId: 'ap-awn', region: 'Multi', status: 'Active', website: 'https://etsy.com' },
    ],
  })

  // ─── Sellers ────────────────────────────────────────────────
  console.log('Creating sellers...')
  await prisma.seller.deleteMany()

  await prisma.seller.createMany({
    data: [
      { id: 'sel-ang', name: 'Angadi Boutique', slug: 'angadi-boutique', region: 'IN-KL', status: 'Active', email: 'owner@angadiboutique.com', autoApproval: false },
      { id: 'sel-mul', name: 'Mulberry Silks Kochi', slug: 'mulberry-silks-kochi', region: 'IN-KL', status: 'Active', autoApproval: false },
      { id: 'sel-kal', name: 'Kalyan Threads', slug: 'kalyan-threads', region: 'IN-KL', status: 'Active', autoApproval: false },
      { id: 'sel-jhu', name: 'Jhumka House', slug: 'jhumka-house', region: 'IN-KL', status: 'Active', autoApproval: false },
      { id: 'sel-amz', name: 'Amazon (Affiliate Imports)', slug: 'amazon-affiliate-imports', region: 'Multi', status: 'Active', autoApproval: true },
      { id: 'sel-myn', name: 'Myntra (Affiliate Imports)', slug: 'myntra-affiliate-imports', region: 'IN', status: 'Active', autoApproval: true },
      { id: 'sel-eli', name: 'Elite Boutique Bangalore', slug: 'elite-boutique-bangalore', region: 'IN-KA', status: 'Active', autoApproval: false },
      { id: 'sel-pad', name: 'Padmasree Designs', slug: 'padmasree-designs', region: 'IN-KL', status: 'Pending', autoApproval: false },
    ],
  })

  // ─── Publishers ─────────────────────────────────────────────
  console.log('Creating publishers...')
  await prisma.publisherDomain.deleteMany()
  await prisma.publisher.deleteMany()

  const publisherData = [
    { id: 'pub-knys', name: 'Kerala Samajam New York', slug: 'kerala-samajam-ny', domain: 'keralasamajamny.org', region: 'US-NY', status: 'Active', revShare: 30, contactName: 'Rajan Nair', contactEmail: 'info@keralasamajamny.org' },
    { id: 'pub-manj', name: 'Malayali Association of New Jersey', slug: 'mma-nj', domain: 'malayalinj.org', region: 'US-NJ', status: 'Active', revShare: 30, contactName: 'Meenakshi Pillai', contactEmail: 'meenakshi@malayalinj.org' },
    { id: 'pub-kct', name: 'Kerala Cultural Forum Toronto', slug: 'kct-toronto', domain: 'kctcanada.ca', region: 'CA-ON', status: 'Active', revShare: 30, contactName: 'Sajan George', contactEmail: 'sajan@kctcanada.ca' },
    { id: 'pub-hma', name: 'Houston Malayali Association', slug: 'hma-tx', domain: 'houstonmalayali.org', region: 'US-TX', status: 'Active', revShare: 30 },
    { id: 'pub-kfa', name: 'Kerala Foundation of Atlanta', slug: 'kfa-atl', domain: 'keralafoundationatl.org', region: 'US-GA', status: 'Active', revShare: 30 },
    { id: 'pub-sicp', name: 'South Indian Community Portal UK', slug: 'sicp-uk', domain: 'sicportal.co.uk', region: 'UK', status: 'Active', revShare: 30 },
    { id: 'pub-onaad', name: 'Onaad — Malayali Diaspora Daily', slug: 'onaad', domain: 'onaad.com', region: 'IN-Global', status: 'Active', revShare: 25, contactName: 'Rohit Varma', contactEmail: 'rohit@onaad.com' },
    { id: 'pub-malu', name: 'Maluvibe — Kerala Entertainment', slug: 'maluvibe', domain: 'maluvibe.in', region: 'IN', status: 'Active', revShare: 30 },
    { id: 'pub-edu', name: 'Edappally Community Network', slug: 'edappally-cn', domain: 'edappallycommunity.in', region: 'IN-KL', status: 'Paused', revShare: 30 },
    { id: 'pub-kspb', name: 'Kerala Samajam Pearland Bay Area', slug: 'kspb', domain: 'kspb.org', region: 'US-CA', status: 'Active', revShare: 30 },
  ]

  for (const pub of publisherData) {
    const { domain, ...pubData } = pub
    await prisma.publisher.create({
      data: { ...pubData, domains: { create: [{ domain, verified: true }] } },
    })
  }

  // ─── Streams ────────────────────────────────────────────────
  console.log('Creating streams...')
  await prisma.stream.deleteMany()

  await prisma.stream.createMany({
    data: [
      { id: 'str-sai', name: 'Sai Pallavi Inspired Looks', slug: 'sai-pallavi-inspired', status: 'Active', sortOrder: 1 },
      { id: 'str-onam', name: 'Onam Fashion Picks 2026', slug: 'onam-fashion-2026', status: 'Active', sortOrder: 2 },
      { id: 'str-wed', name: 'Kerala Wedding Guest Looks', slug: 'kerala-wedding-guest', status: 'Active', sortOrder: 3 },
      { id: 'str-eth', name: 'Malayalam Actress Ethnicwear', slug: 'malayalam-actress-ethnic', status: 'Active', sortOrder: 4 },
      { id: 'str-jhu', name: 'Jhumkas & Statement Earrings', slug: 'jhumkas-statement', status: 'Active', sortOrder: 5 },
      { id: 'str-bud', name: 'Amazon Budget Finds', slug: 'amazon-budget-finds', status: 'Active', sortOrder: 6 },
      { id: 'str-men', name: "Men's Celebrity Style", slug: 'mens-celebrity-style', status: 'Active', sortOrder: 7 },
      { id: 'str-prem', name: 'Premium Boutique Picks', slug: 'premium-boutique', status: 'Active', sortOrder: 8 },
      { id: 'str-stage', name: 'Singer Stage Looks', slug: 'singer-stage-looks', status: 'Paused', sortOrder: 9 },
    ],
  })

  // ─── Publisher Stream Rules ─────────────────────────────────
  console.log('Creating publisher stream rules...')
  await prisma.publisherStreamRule.deleteMany()

  const streamAssignments = [
    { pub: 'pub-onaad', streams: ['str-sai', 'str-onam', 'str-wed', 'str-eth', 'str-jhu', 'str-bud', 'str-men', 'str-prem'] },
    { pub: 'pub-malu', streams: ['str-sai', 'str-onam', 'str-eth', 'str-jhu', 'str-bud'] },
    { pub: 'pub-kct', streams: ['str-sai', 'str-onam', 'str-wed', 'str-eth', 'str-jhu', 'str-bud', 'str-prem'] },
    { pub: 'pub-knys', streams: ['str-onam', 'str-wed', 'str-eth', 'str-jhu', 'str-bud', 'str-men'] },
    { pub: 'pub-manj', streams: ['str-onam', 'str-wed', 'str-eth', 'str-bud'] },
    { pub: 'pub-hma', streams: ['str-sai', 'str-onam', 'str-wed', 'str-eth'] },
    { pub: 'pub-kfa', streams: ['str-onam', 'str-eth', 'str-bud'] },
    { pub: 'pub-sicp', streams: ['str-sai', 'str-onam', 'str-eth', 'str-jhu', 'str-bud'] },
    { pub: 'pub-kspb', streams: ['str-onam', 'str-wed', 'str-eth', 'str-bud'] },
    { pub: 'pub-edu', streams: ['str-onam', 'str-eth'] },
  ]

  for (const { pub, streams } of streamAssignments) {
    await prisma.publisherStreamRule.createMany({
      data: streams.map((streamId) => ({ publisherId: pub, streamId, enabled: true })),
    })
  }

  // ─── Widgets ────────────────────────────────────────────────
  console.log('Creating widget configs...')
  await prisma.widgetConfig.deleteMany()

  const widgetData = [
    { name: 'Onaad Main Feed', siteKey: 'onaad-main-001', publisherId: 'pub-onaad', layout: 'grid', maxItems: 10, status: 'Active' },
    { name: 'Onaad Sidebar', siteKey: 'onaad-sidebar-002', publisherId: 'pub-onaad', layout: 'list', maxItems: 5, status: 'Active' },
    { name: 'Onaad Mobile', siteKey: 'onaad-mobile-003', publisherId: 'pub-onaad', layout: 'carousel', maxItems: 8, status: 'Active' },
    { name: 'Maluvibe Grid', siteKey: 'maluvibe-grid-001', publisherId: 'pub-malu', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'Maluvibe Compact', siteKey: 'maluvibe-compact-002', publisherId: 'pub-malu', layout: 'list', maxItems: 4, status: 'Active' },
    { name: 'KCT Toronto Widget', siteKey: 'kct-main-001', publisherId: 'pub-kct', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'KCT Fashion', siteKey: 'kct-fashion-002', publisherId: 'pub-kct', layout: 'carousel', maxItems: 6, status: 'Active' },
    { name: 'KCT Sidebar', siteKey: 'kct-sidebar-003', publisherId: 'pub-kct', layout: 'list', maxItems: 4, status: 'Active' },
    { name: 'KCT Events', siteKey: 'kct-events-004', publisherId: 'pub-kct', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'Kerala Samajam NY', siteKey: 'knys-main-001', publisherId: 'pub-knys', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'Kerala Samajam NY Sidebar', siteKey: 'knys-sidebar-002', publisherId: 'pub-knys', layout: 'list', maxItems: 5, status: 'Active' },
    { name: 'Kerala Samajam NY Events', siteKey: 'knys-events-003', publisherId: 'pub-knys', layout: 'grid', maxItems: 6, status: 'Active' },
    { name: 'MMA NJ Widget', siteKey: 'mma-nj-main-001', publisherId: 'pub-manj', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'MMA NJ Mobile', siteKey: 'mma-nj-mobile-002', publisherId: 'pub-manj', layout: 'carousel', maxItems: 6, status: 'Active' },
    { name: 'Houston Malayali', siteKey: 'hma-main-001', publisherId: 'pub-hma', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'Houston Malayali Mobile', siteKey: 'hma-mobile-002', publisherId: 'pub-hma', layout: 'carousel', maxItems: 6, status: 'Active' },
    { name: 'KFA Atlanta', siteKey: 'kfa-main-001', publisherId: 'pub-kfa', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'SICP UK Widget', siteKey: 'sicp-main-001', publisherId: 'pub-sicp', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'SICP UK Sidebar', siteKey: 'sicp-sidebar-002', publisherId: 'pub-sicp', layout: 'list', maxItems: 5, status: 'Active' },
    { name: 'SICP UK Fashion', siteKey: 'sicp-fashion-003', publisherId: 'pub-sicp', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'KSPB Widget', siteKey: 'kspb-main-001', publisherId: 'pub-kspb', layout: 'grid', maxItems: 8, status: 'Active' },
    { name: 'KSPB Mobile', siteKey: 'kspb-mobile-002', publisherId: 'pub-kspb', layout: 'carousel', maxItems: 6, status: 'Active' },
    { name: 'Edappally Widget', siteKey: 'edu-main-001', publisherId: 'pub-edu', layout: 'grid', maxItems: 8, status: 'Paused' },
  ]

  for (const w of widgetData) {
    await prisma.widgetConfig.create({ data: w })
  }

  // ─── Celebrities ────────────────────────────────────────────
  console.log('Creating celebrities...')
  await prisma.celebrity.deleteMany()

  await prisma.celebrity.createMany({
    data: [
      { id: 'cel-sai', name: 'Sai Pallavi', slug: 'sai-pallavi', profession: 'Actor', language: 'Malayalam · Tamil · Telugu', region: 'Kerala', status: 'Active' },
      { id: 'cel-dulq', name: 'Dulquer Salmaan', slug: 'dulquer-salmaan', profession: 'Actor', language: 'Malayalam · Hindi', region: 'Kerala', status: 'Active' },
      { id: 'cel-naz', name: 'Nazriya Nazim', slug: 'nazriya-nazim', profession: 'Actor', language: 'Malayalam · Tamil', region: 'Kerala', status: 'Active' },
      { id: 'cel-kal', name: 'Kalyani Priyadarshan', slug: 'kalyani-priyadarshan', profession: 'Actor', language: 'Malayalam · Tamil', region: 'Kerala', status: 'Active' },
      { id: 'cel-aish', name: 'Aishwarya Lekshmi', slug: 'aishwarya-lekshmi', profession: 'Actor', language: 'Malayalam · Tamil', region: 'Kerala', status: 'Active' },
      { id: 'cel-fah', name: 'Fahadh Faasil', slug: 'fahadh-faasil', profession: 'Actor', language: 'Malayalam', region: 'Kerala', status: 'Active' },
      { id: 'cel-tov', name: 'Tovino Thomas', slug: 'tovino-thomas', profession: 'Actor', language: 'Malayalam', region: 'Kerala', status: 'Active' },
      { id: 'cel-par', name: 'Parvathy Thiruvothu', slug: 'parvathy-thiruvothu', profession: 'Actor', language: 'Malayalam · English', region: 'Kerala', status: 'Active' },
      { id: 'cel-nim', name: 'Nimisha Sajayan', slug: 'nimisha-sajayan', profession: 'Actor', language: 'Malayalam', region: 'Kerala', status: 'Active' },
      { id: 'cel-shr', name: 'Shreya Ghoshal', slug: 'shreya-ghoshal', profession: 'Singer', language: 'Multi', region: 'Pan-India', status: 'Active' },
    ],
  })

  // ─── Products ───────────────────────────────────────────────
  console.log('Creating products...')
  await prisma.productImage.deleteMany()
  await prisma.product.deleteMany()

  const productRecords = [
    { id: 'pr-1', title: 'Pastel pink cotton salwar set with embroidery', slug: 'pastel-pink-cotton-salwar-set', sellerId: 'sel-ang', merchantId: 'mer-ang', categoryId: 'cat-salwar', price: 2899, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://angadiboutique.com/products/pastel-pink-salwar' },
    { id: 'pr-2', title: 'Beige linen oversized shirt — unisex', slug: 'beige-linen-oversized-shirt', sellerId: 'sel-mul', merchantId: 'mer-myn', categoryId: 'cat-shirts', price: 1499, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://myntra.com/beige-linen-shirt' },
    { id: 'pr-3', title: 'Gold-plated temple jhumka earrings — Kemp stones', slug: 'gold-plated-temple-jhumka', sellerId: 'sel-jhu', merchantId: 'mer-amz', categoryId: 'cat-jewelry', price: 849, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://amazon.in/dp/B0EXAMPLE3' },
    { id: 'pr-4', title: 'Mustard silk saree with maroon border — Kanchipuram style', slug: 'mustard-silk-saree-kanchipuram', sellerId: 'sel-mul', merchantId: 'mer-ang', categoryId: 'cat-saree', price: 6499, currency: 'INR', availability: 'Low stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://angadiboutique.com/products/mustard-silk-saree' },
    { id: 'pr-5', title: 'Off-white kanchipuram saree with zari work', slug: 'off-white-kanchipuram-saree', sellerId: 'sel-mul', merchantId: 'mer-ang', categoryId: 'cat-saree', price: 8499, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://angadiboutique.com/products/off-white-kanchipuram' },
    { id: 'pr-6', title: 'Beige leather loafers — handcrafted Kozhikode', slug: 'beige-leather-loafers-kozhikode', sellerId: 'sel-eli', merchantId: 'mer-ang', categoryId: 'cat-shoes', price: 3299, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://eliteboutique.in/beige-loafers' },
    { id: 'pr-7', title: 'Oxidized silver jhumkas — affordable', slug: 'oxidized-silver-jhumkas', sellerId: 'sel-jhu', merchantId: 'mer-amz', categoryId: 'cat-jewelry', price: 399, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://amazon.in/dp/B0EXAMPLE7' },
    { id: 'pr-8', title: 'Tissue saree with gold border — sadhya special', slug: 'tissue-saree-gold-border', sellerId: 'sel-ang', merchantId: 'mer-ang', categoryId: 'cat-saree', price: 4299, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://angadiboutique.com/products/tissue-saree' },
    { id: 'pr-9', title: 'Cream cotton kurta with thread embroidery', slug: 'cream-cotton-kurta-thread', sellerId: 'sel-kal', merchantId: 'mer-myn', categoryId: 'cat-kurti', price: 1299, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://myntra.com/cream-cotton-kurta' },
    { id: 'pr-10', title: 'Dusty rose georgette saree — minimalist', slug: 'dusty-rose-georgette-saree', sellerId: 'sel-ang', merchantId: 'mer-myn', categoryId: 'cat-saree', price: 2499, currency: 'INR', availability: 'In stock', approval: 'Pending', status: 'Pending', health: 'Unknown', affiliateUrl: 'https://myntra.com/dusty-rose-saree' },
    { id: 'pr-11', title: 'Black denim jacket — Tovino style', slug: 'black-denim-jacket-tovino', sellerId: 'sel-amz', merchantId: 'mer-amz', categoryId: 'cat-mens-cas', price: 1799, currency: 'INR', availability: 'Out of stock', approval: 'Approved', status: 'Active', health: 'Out of stock', affiliateUrl: 'https://amazon.in/dp/B0EXAMPLE11' },
    { id: 'pr-12', title: 'Crystal-studded clutch — bridal accessory', slug: 'crystal-studded-clutch-bridal', sellerId: 'sel-pad', merchantId: 'mer-ang', categoryId: 'cat-acc', price: 1899, currency: 'INR', availability: 'In stock', approval: 'Pending', status: 'Pending', health: 'Unknown', affiliateUrl: 'https://padmasreedesigns.com/clutch' },
    { id: 'pr-13', title: 'Maroon velvet blouse — wedding ready', slug: 'maroon-velvet-blouse-wedding', sellerId: 'sel-kal', merchantId: 'mer-ang', categoryId: 'cat-blouse', price: 1899, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', affiliateUrl: 'https://angadiboutique.com/products/maroon-blouse' },
    { id: 'pr-14', title: 'Affordable jhumka set — 5 pairs', slug: 'affordable-jhumka-set-5pairs', sellerId: 'sel-amz', merchantId: 'mer-amz', categoryId: 'cat-jewelry', price: 599, currency: 'INR', availability: 'In stock', approval: 'Approved', status: 'Active', health: 'Image broken', affiliateUrl: 'https://amazon.in/dp/B0EXAMPLE14' },
  ]

  for (const product of productRecords) {
    await prisma.product.create({ data: product })
  }

  // ─── Product Streams ────────────────────────────────────────
  console.log('Creating product streams...')
  await prisma.productStream.deleteMany()

  await prisma.productStream.createMany({
    data: [
      { productId: 'pr-1', streamId: 'str-sai' },
      { productId: 'pr-1', streamId: 'str-eth' },
      { productId: 'pr-2', streamId: 'str-men' },
      { productId: 'pr-3', streamId: 'str-jhu' },
      { productId: 'pr-3', streamId: 'str-sai' },
      { productId: 'pr-3', streamId: 'str-bud' },
      { productId: 'pr-4', streamId: 'str-eth' },
      { productId: 'pr-4', streamId: 'str-wed' },
      { productId: 'pr-5', streamId: 'str-onam' },
      { productId: 'pr-5', streamId: 'str-eth' },
      { productId: 'pr-5', streamId: 'str-wed' },
      { productId: 'pr-6', streamId: 'str-men' },
      { productId: 'pr-7', streamId: 'str-jhu' },
      { productId: 'pr-7', streamId: 'str-bud' },
      { productId: 'pr-8', streamId: 'str-onam' },
      { productId: 'pr-8', streamId: 'str-wed' },
      { productId: 'pr-9', streamId: 'str-onam' },
      { productId: 'pr-9', streamId: 'str-bud' },
      { productId: 'pr-11', streamId: 'str-men' },
      { productId: 'pr-12', streamId: 'str-wed' },
      { productId: 'pr-12', streamId: 'str-prem' },
      { productId: 'pr-13', streamId: 'str-wed' },
      { productId: 'pr-13', streamId: 'str-prem' },
      { productId: 'pr-14', streamId: 'str-jhu' },
      { productId: 'pr-14', streamId: 'str-bud' },
    ],
  })

  // ─── Looks ──────────────────────────────────────────────────
  console.log('Creating looks...')
  await prisma.lookProduct.deleteMany()
  await prisma.lookStream.deleteMany()
  await prisma.look.deleteMany()

  const looksData = [
    { id: 'lk-1', title: "Sai Pallavi's pastel salwar at Premalu promotions", slug: 'sai-pallavi-pastel-salwar-premalu', celebrityId: 'cel-sai', categoryId: 'cat-salwar', claimLevel: 'Inspired by', status: 'Published', publishedAt: new Date('2026-05-18'), streams: ['str-sai', 'str-eth'], products: ['pr-1', 'pr-3', 'pr-9'] },
    { id: 'lk-2', title: "Dulquer's linen King of Kotha press tour", slug: 'dulquer-linen-king-of-kotha', celebrityId: 'cel-dulq', categoryId: 'cat-shirts', claimLevel: 'Similar', status: 'Published', publishedAt: new Date('2026-05-16'), streams: ['str-men'], products: ['pr-2', 'pr-6'] },
    { id: 'lk-3', title: "Nazriya's gold jhumkas — family pooja look", slug: 'nazriya-gold-jhumkas-pooja', celebrityId: 'cel-naz', categoryId: 'cat-jewelry', claimLevel: 'Inspired by', status: 'Published', publishedAt: new Date('2026-05-14'), streams: ['str-jhu', 'str-sai'], products: ['pr-3', 'pr-7', 'pr-14'] },
    { id: 'lk-4', title: "Kalyani's mustard Bro Daddy saree", slug: 'kalyani-mustard-bro-daddy-saree', celebrityId: 'cel-kal', categoryId: 'cat-saree', claimLevel: 'Inspired by', status: 'Published', publishedAt: new Date('2026-05-12'), streams: ['str-eth', 'str-wed'], products: ['pr-4', 'pr-13'] },
    { id: 'lk-5', title: "Aishwarya's white kanchipuram for Onam 2026", slug: 'aishwarya-white-kanchipuram-onam', celebrityId: 'cel-aish', categoryId: 'cat-saree', claimLevel: 'Inspired by', status: 'Published', publishedAt: new Date('2026-05-10'), streams: ['str-onam', 'str-eth'], products: ['pr-5', 'pr-8', 'pr-9'] },
    { id: 'lk-6', title: "Fahadh's Aavesham casual streetwear", slug: 'fahadh-aavesham-casual', celebrityId: 'cel-fah', categoryId: 'cat-mens-cas', claimLevel: 'Similar', status: 'Draft', streams: ['str-men'], products: ['pr-11'] },
    { id: 'lk-7', title: 'Onam sadhya guest look — beige tissue saree', slug: 'onam-sadhya-guest-tissue-saree', categoryId: 'cat-saree', claimLevel: 'Inspired by', status: 'Published', publishedAt: new Date('2026-05-08'), streams: ['str-onam', 'str-wed'], products: ['pr-8', 'pr-5', 'pr-9'] },
    { id: 'lk-8', title: "Parvathy's office wear minimalism", slug: 'parvathy-office-wear', celebrityId: 'cel-par', categoryId: 'cat-work', claimLevel: 'Inspired by', status: 'Published', publishedAt: new Date('2026-05-06'), streams: ['str-prem'], products: ['pr-9', 'pr-12'] },
    { id: 'lk-9', title: "Nimisha's village wedding cotton saree", slug: 'nimisha-village-wedding-saree', celebrityId: 'cel-nim', categoryId: 'cat-saree', claimLevel: 'Inspired by', status: 'Review', streams: ['str-wed'], products: ['pr-4', 'pr-13'] },
    { id: 'lk-10', title: "Tovino's Minnal Murali off-duty hoodie", slug: 'tovino-minnal-murali-hoodie', celebrityId: 'cel-tov', categoryId: 'cat-mens-cas', claimLevel: 'Similar', status: 'Published', publishedAt: new Date('2026-05-02'), streams: ['str-men'], products: ['pr-11', 'pr-2'] },
  ]

  for (const look of looksData) {
    const { streams, products, ...lookData } = look
    await prisma.look.create({
      data: {
        ...lookData,
        lookStreams: { create: streams.map((streamId) => ({ streamId })) },
        lookProducts: { create: products.map((productId, i) => ({ productId, sortOrder: i })) },
      },
    })
  }

  // ─── Users ──────────────────────────────────────────────────
  console.log('Creating users...')
  await prisma.auditLog.deleteMany()
  await prisma.user.deleteMany()

  await prisma.user.create({
    data: {
      id: 'usr-admin',
      name: 'Anu Menon',
      email: 'admin@lukstream.com',
      password: await hashPassword('admin123'),
      role: 'SUPER_ADMIN',
      status: 'Active',
    },
  })

  await prisma.user.create({
    data: {
      id: 'usr-rohit',
      name: 'Rohit Varma',
      email: 'rohit@onaad.com',
      password: await hashPassword('pub123'),
      role: 'PUBLISHER_ADMIN',
      status: 'Active',
      publisherId: 'pub-onaad',
    },
  })

  await prisma.user.create({
    data: {
      id: 'usr-meenakshi',
      name: 'Meenakshi Pillai',
      email: 'meenakshi@malayalinj.org',
      password: await hashPassword('pub123'),
      role: 'PUBLISHER_ADMIN',
      status: 'Active',
      publisherId: 'pub-manj',
    },
  })

  await prisma.user.create({
    data: {
      id: 'usr-angadi',
      name: 'Angadi Owner',
      email: 'owner@angadiboutique.com',
      password: await hashPassword('sel123'),
      role: 'SELLER_ADMIN',
      status: 'Active',
      sellerId: 'sel-ang',
    },
  })

  await prisma.user.create({
    data: {
      id: 'usr-editor',
      name: 'Lukstream Editor',
      email: 'editor@lukstream.com',
      password: await hashPassword('editor123'),
      role: 'EDITOR',
      status: 'Active',
    },
  })

  // ─── Sample Events ──────────────────────────────────────────
  console.log('Creating sample events...')
  await prisma.event.deleteMany()

  const now = new Date()
  const eventBatch = []
  const publishers = ['pub-onaad', 'pub-malu', 'pub-kct', 'pub-knys', 'pub-manj', 'pub-hma']
  const streams = ['str-sai', 'str-onam', 'str-wed', 'str-eth', 'str-jhu', 'str-bud']
  const productIds = ['pr-1', 'pr-3', 'pr-5', 'pr-7', 'pr-8']

  for (let day = 29; day >= 0; day--) {
    const d = new Date(now)
    d.setDate(now.getDate() - day)
    const eventsPerDay = 150 + Math.floor(Math.random() * 100)

    for (let i = 0; i < eventsPerDay; i++) {
      const pub = publishers[Math.floor(Math.random() * publishers.length)]
      const stream = streams[Math.floor(Math.random() * streams.length)]
      const eventDate = new Date(d)
      eventDate.setHours(Math.floor(Math.random() * 24))
      eventDate.setMinutes(Math.floor(Math.random() * 60))

      eventBatch.push({ type: 'IMPRESSION', publisherId: pub, streamId: stream, occurredAt: eventDate, domain: `example-${pub.slice(-3)}.com` })

      if (Math.random() < 0.055) {
        eventBatch.push({
          type: 'PRODUCT_CLICK',
          publisherId: pub,
          streamId: stream,
          productId: productIds[Math.floor(Math.random() * productIds.length)],
          occurredAt: new Date(eventDate.getTime() + 60000),
          domain: `example-${pub.slice(-3)}.com`,
        })
      }
    }
  }

  const CHUNK = 500
  for (let i = 0; i < eventBatch.length; i += CHUNK) {
    await prisma.event.createMany({ data: eventBatch.slice(i, i + CHUNK) })
  }

  // ─── Tracking Links ─────────────────────────────────────────
  console.log('Creating tracking links...')
  await prisma.trackingLink.deleteMany()

  await prisma.trackingLink.createMany({
    data: [
      { code: 'lk_kts_18420', productId: 'pr-7', publisherId: 'pub-onaad', streamId: 'str-bud' },
      { code: 'lk_kts_18421', productId: 'pr-8', publisherId: 'pub-malu', streamId: 'str-eth' },
      { code: 'lk_kts_18419', productId: 'pr-9', publisherId: 'pub-knys', streamId: 'str-onam' },
      { code: 'lk_kts_18415', productId: 'pr-4', publisherId: 'pub-kct', streamId: 'str-wed' },
      { code: 'lk_kts_18411', productId: 'pr-14', publisherId: 'pub-onaad', streamId: 'str-bud' },
      { code: 'lk_kts_18408', productId: 'pr-1', publisherId: 'pub-hma', streamId: 'str-sai' },
      { code: 'lk_kts_18402', productId: 'pr-3', publisherId: 'pub-kct', streamId: 'str-jhu' },
    ],
  })

  // ─── Conversions ────────────────────────────────────────────
  console.log('Creating conversion events...')
  await prisma.conversionEvent.deleteMany()

  await prisma.conversionEvent.createMany({
    data: [
      { providerId: 'ap-amz', providerEventId: 'amz_8842x', trackingCode: 'lk_kts_18420', publisherId: 'pub-onaad', streamId: 'str-bud', productId: 'pr-7', sellerId: 'sel-jhu', orderId: '#A8842X', saleAmount: 399, commissionAmount: 40, currency: 'INR', status: 'Approved', occurredAt: new Date('2026-05-25T14:32:00Z') },
      { providerId: 'ap-imp', providerEventId: 'imp_p9123', trackingCode: 'lk_kts_18421', publisherId: 'pub-malu', streamId: 'str-eth', productId: 'pr-8', sellerId: 'sel-ang', orderId: 'ANG-9123', saleAmount: 4299, commissionAmount: 645, currency: 'INR', status: 'Approved', occurredAt: new Date('2026-05-25T11:48:00Z') },
      { providerId: 'ap-cj', providerEventId: 'cj_5582m', trackingCode: 'lk_kts_18419', publisherId: 'pub-knys', streamId: 'str-onam', productId: 'pr-9', sellerId: 'sel-kal', orderId: 'MYN-5582M', saleAmount: 1299, commissionAmount: 130, currency: 'INR', status: 'Pending', occurredAt: new Date('2026-05-25T10:22:00Z') },
      { providerId: 'ap-dir', providerEventId: 'ang_7741', trackingCode: 'lk_kts_18415', publisherId: 'pub-kct', streamId: 'str-wed', productId: 'pr-4', sellerId: 'sel-mul', orderId: 'MUL-7741', saleAmount: 6499, commissionAmount: 974, currency: 'INR', status: 'Approved', occurredAt: new Date('2026-05-25T08:14:00Z') },
      { providerId: 'ap-amz', providerEventId: 'amz_4421k', trackingCode: 'lk_kts_18411', publisherId: 'pub-onaad', streamId: 'str-bud', productId: 'pr-14', sellerId: 'sel-amz', orderId: '#A4421K', saleAmount: 599, commissionAmount: 60, currency: 'INR', status: 'Approved', occurredAt: new Date('2026-05-24T22:08:00Z') },
      { providerId: null, providerEventId: null, trackingCode: null, publisherId: null, orderId: 'CSV-2026-05-IMPORT', saleAmount: 12480, commissionAmount: 1248, currency: 'INR', status: 'Unattributed' },
      { providerId: 'ap-imp', providerEventId: 'imp_p9088', trackingCode: 'lk_kts_18408', publisherId: 'pub-hma', streamId: 'str-sai', productId: 'pr-1', sellerId: 'sel-ang', orderId: 'ANG-9088', saleAmount: 2899, commissionAmount: 435, currency: 'INR', status: 'Approved', occurredAt: new Date('2026-05-24T16:42:00Z') },
      { providerId: 'ap-cj', providerEventId: 'cj_5511m', trackingCode: 'lk_kts_18402', publisherId: 'pub-kct', streamId: 'str-jhu', productId: 'pr-3', sellerId: 'sel-jhu', orderId: 'MYN-5511M', saleAmount: 849, commissionAmount: 85, currency: 'INR', status: 'Reversed', occurredAt: new Date('2026-05-23T11:14:00Z') },
    ],
  })

  // ─── Product Health Checks ───────────────────────────────────
  console.log('Creating product health checks...')
  await prisma.productHealthCheck.deleteMany()

  await prisma.productHealthCheck.createMany({
    data: [
      { productId: 'pr-1', status: 'HEALTHY', detail: 'All checks passed', checkedAt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
      { productId: 'pr-3', status: 'HEALTHY', detail: 'All checks passed', checkedAt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
      { productId: 'pr-5', status: 'HEALTHY', detail: 'All checks passed', checkedAt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
      { productId: 'pr-7', status: 'HEALTHY', detail: 'All checks passed', checkedAt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
      { productId: 'pr-11', status: 'BROKEN_LINK', detail: 'Amazon URL returns 404 since May 24', checkedAt: new Date(Date.now() - 36 * 60 * 60 * 1000) },
      { productId: 'pr-11', status: 'OUT_OF_STOCK', detail: 'Stock check failed 3 consecutive runs', checkedAt: new Date(Date.now() - 36 * 60 * 60 * 1000) },
      { productId: 'pr-14', status: 'IMAGE_BROKEN', detail: 'Primary image returns 403', checkedAt: new Date(Date.now() - 4 * 60 * 60 * 1000) },
    ],
  })

  // ─── Audit Logs ─────────────────────────────────────────────
  console.log('Creating audit logs...')

  await prisma.auditLog.createMany({
    data: [
      { actorId: 'usr-admin', actorName: 'Anu Menon', action: 'LOGIN', entityType: 'User', entityId: 'usr-admin', createdAt: new Date(Date.now() - 5 * 60 * 1000) },
      { actorId: 'usr-admin', actorName: 'Anu Menon', action: 'CREATE', entityType: 'Publisher', entityId: 'pub-onaad', after: JSON.stringify({ name: 'Onaad — Malayali Diaspora Daily', slug: 'onaad' }), createdAt: new Date(Date.now() - 60 * 60 * 1000) },
      { actorId: 'usr-admin', actorName: 'Anu Menon', action: 'APPROVE', entityType: 'Product', entityId: 'pr-1', after: JSON.stringify({ approval: 'Approved', status: 'Active' }), createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000) },
      { actorId: 'usr-admin', actorName: 'Anu Menon', action: 'PUBLISH', entityType: 'Look', entityId: 'lk-5', after: JSON.stringify({ status: 'Published' }), createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000) },
      { actorId: 'usr-editor', actorName: 'Lukstream Editor', action: 'UPDATE', entityType: 'Look', entityId: 'lk-1', before: JSON.stringify({ title: 'Old title' }), after: JSON.stringify({ title: "Sai Pallavi's pastel salwar at Premalu promotions" }), createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000) },
      { actorId: 'usr-rohit', actorName: 'Rohit Varma', action: 'LOGIN', entityType: 'User', entityId: 'usr-rohit', createdAt: new Date(Date.now() - 30 * 60 * 1000) },
    ],
  })

  // ─── Settings ───────────────────────────────────────────────
  console.log('Creating settings...')
  await prisma.setting.deleteMany()

  await prisma.setting.createMany({
    data: [
      { key: 'disclosure_text', value: 'This page contains affiliate links. We may earn a commission when you make a purchase.' },
      { key: 'widget_default_theme', value: 'light' },
      { key: 'widget_default_layout', value: 'grid' },
      { key: 'widget_default_max_items', value: '8' },
      { key: 'default_currency', value: 'INR' },
      { key: 'default_rev_share', value: '30' },
      { key: 'platform_name', value: 'Lukstream' },
      { key: 'support_email', value: 'support@lukstream.com' },
      { key: 'cdn_url', value: 'https://cdn.lukstream.com' },
      { key: 'health_check_interval_hours', value: '6' },
      { key: 'auto_pause_broken_products', value: 'false' },
      { key: 'postback_grace_period_minutes', value: '30' },
      { key: 'max_widget_items', value: '20' },
    ],
  })

  console.log('Seed complete!')
  console.log('   Admin:     admin@lukstream.com / admin123')
  console.log('   Publisher: rohit@onaad.com / pub123')
  console.log('   Publisher: meenakshi@malayalinj.org / pub123')
  console.log('   Seller:    owner@angadiboutique.com / sel123')
  console.log('   Editor:    editor@lukstream.com / editor123')
}

main()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
