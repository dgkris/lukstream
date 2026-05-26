// Lukstream — mock data
// Malayalam/South-Indian celebrity commerce platform

window.LUK = window.LUK || {};

LUK.celebrities = [
  { id: 'cel-sai', name: 'Sai Pallavi', profession: 'Actor', language: 'Malayalam · Tamil · Telugu', region: 'Kerala', looks: 24, streams: 4, impressions: 184320, clicks: 9216, ctr: 5.0, status: 'Active', tone: '#D97A2C' },
  { id: 'cel-dulq', name: 'Dulquer Salmaan', profession: 'Actor', language: 'Malayalam · Hindi', region: 'Kerala', looks: 19, streams: 3, impressions: 142180, clicks: 6240, ctr: 4.4, status: 'Active', tone: '#7A1F1F' },
  { id: 'cel-naz', name: 'Nazriya Nazim', profession: 'Actor', language: 'Malayalam · Tamil', region: 'Kerala', looks: 21, streams: 4, impressions: 168440, clicks: 8056, ctr: 4.8, status: 'Active', tone: '#C9A14A' },
  { id: 'cel-kal', name: 'Kalyani Priyadarshan', profession: 'Actor', language: 'Malayalam · Tamil', region: 'Kerala', looks: 17, streams: 3, impressions: 121600, clicks: 5320, ctr: 4.4, status: 'Active', tone: '#3D6B5A' },
  { id: 'cel-aish', name: 'Aishwarya Lekshmi', profession: 'Actor', language: 'Malayalam · Tamil', region: 'Kerala', looks: 14, streams: 3, impressions: 96420, clicks: 4011, ctr: 4.2, status: 'Active', tone: '#A0522D' },
  { id: 'cel-fah', name: 'Fahadh Faasil', profession: 'Actor', language: 'Malayalam', region: 'Kerala', looks: 11, streams: 2, impressions: 72180, clicks: 2599, ctr: 3.6, status: 'Active', tone: '#3A4A5A' },
  { id: 'cel-tov', name: 'Tovino Thomas', profession: 'Actor', language: 'Malayalam', region: 'Kerala', looks: 12, streams: 2, impressions: 81000, clicks: 3240, ctr: 4.0, status: 'Active', tone: '#5A3A1F' },
  { id: 'cel-par', name: 'Parvathy Thiruvothu', profession: 'Actor', language: 'Malayalam · English', region: 'Kerala', looks: 9, streams: 2, impressions: 54200, clicks: 2168, ctr: 4.0, status: 'Active', tone: '#7A4A6A' },
  { id: 'cel-nim', name: 'Nimisha Sajayan', profession: 'Actor', language: 'Malayalam', region: 'Kerala', looks: 8, streams: 2, impressions: 47800, clicks: 1816, ctr: 3.8, status: 'Active', tone: '#4A6A3A' },
  { id: 'cel-shr', name: 'Shreya Ghoshal', profession: 'Singer', language: 'Multi', region: 'Pan-India', looks: 6, streams: 1, impressions: 32400, clicks: 1004, ctr: 3.1, status: 'Active', tone: '#8B2C5A' },
];

LUK.streams = [
  { id: 'str-sai', name: 'Sai Pallavi Inspired Looks', slug: 'sai-pallavi-inspired', products: 38, looks: 14, publishers: 7, impressions: 84200, clicks: 4421, ctr: 5.2, conversions: 142, revenue: 18420, status: 'Active', order: 1 },
  { id: 'str-onam', name: 'Onam Fashion Picks 2026', slug: 'onam-fashion-2026', products: 64, looks: 22, publishers: 12, impressions: 142800, clicks: 7997, ctr: 5.6, conversions: 246, revenue: 31420, status: 'Active', order: 2 },
  { id: 'str-wed', name: 'Kerala Wedding Guest Looks', slug: 'kerala-wedding-guest', products: 51, looks: 18, publishers: 9, impressions: 96400, clicks: 4724, ctr: 4.9, conversions: 178, revenue: 26840, status: 'Active', order: 3 },
  { id: 'str-eth', name: 'Malayalam Actress Ethnicwear', slug: 'malayalam-actress-ethnic', products: 72, looks: 26, publishers: 11, impressions: 118200, clicks: 5556, ctr: 4.7, conversions: 198, revenue: 24180, status: 'Active', order: 4 },
  { id: 'str-jhu', name: 'Jhumkas & Statement Earrings', slug: 'jhumkas-statement', products: 44, looks: 12, publishers: 8, impressions: 76200, clicks: 4191, ctr: 5.5, conversions: 124, revenue: 9840, status: 'Active', order: 5 },
  { id: 'str-bud', name: 'Amazon Budget Finds', slug: 'amazon-budget-finds', products: 86, looks: 9, publishers: 14, impressions: 168400, clicks: 9255, ctr: 5.5, conversions: 312, revenue: 14200, status: 'Active', order: 6 },
  { id: 'str-men', name: "Men's Celebrity Style", slug: 'mens-celebrity-style', products: 32, looks: 11, publishers: 6, impressions: 48200, clicks: 1735, ctr: 3.6, conversions: 64, revenue: 8420, status: 'Active', order: 7 },
  { id: 'str-prem', name: 'Premium Boutique Picks', slug: 'premium-boutique', products: 24, looks: 8, publishers: 5, impressions: 32100, clicks: 1252, ctr: 3.9, conversions: 41, revenue: 19840, status: 'Active', order: 8 },
  { id: 'str-stage', name: 'Singer Stage Looks', slug: 'singer-stage-looks', products: 18, looks: 6, publishers: 4, impressions: 21400, clicks: 749, ctr: 3.5, conversions: 22, revenue: 4640, status: 'Paused', order: 9 },
];

LUK.publishers = [
  { id: 'pub-knys', name: 'Kerala Samajam New York', slug: 'kerala-samajam-ny', domain: 'keralasamajamny.org', region: 'US-NY', status: 'Active', widgets: 3, streams: 6, impressions: 84200, clicks: 4220, ctr: 5.0, conversions: 142, revenue: 8420, lastActivity: '2 min ago', revShare: 30 },
  { id: 'pub-manj', name: 'Malayali Association of New Jersey', slug: 'mma-nj', domain: 'malayalinj.org', region: 'US-NJ', status: 'Active', widgets: 2, streams: 5, impressions: 68400, clicks: 3420, ctr: 5.0, conversions: 108, revenue: 6840, lastActivity: '12 min ago', revShare: 30 },
  { id: 'pub-kct', name: 'Kerala Cultural Forum Toronto', slug: 'kct-toronto', domain: 'kctcanada.ca', region: 'CA-ON', status: 'Active', widgets: 4, streams: 7, impressions: 96400, clicks: 5208, ctr: 5.4, conversions: 168, revenue: 9640, lastActivity: '1 hr ago', revShare: 30 },
  { id: 'pub-hma', name: 'Houston Malayali Association', slug: 'hma-tx', domain: 'houstonmalayali.org', region: 'US-TX', status: 'Active', widgets: 2, streams: 4, impressions: 52400, clicks: 2620, ctr: 5.0, conversions: 84, revenue: 5240, lastActivity: '3 hr ago', revShare: 30 },
  { id: 'pub-kfa', name: 'Kerala Foundation of Atlanta', slug: 'kfa-atl', domain: 'keralafoundationatl.org', region: 'US-GA', status: 'Active', widgets: 1, streams: 3, impressions: 38400, clicks: 1844, ctr: 4.8, conversions: 62, revenue: 3840, lastActivity: '5 hr ago', revShare: 30 },
  { id: 'pub-sicp', name: 'South Indian Community Portal UK', slug: 'sicp-uk', domain: 'sicportal.co.uk', region: 'UK', status: 'Active', widgets: 3, streams: 5, impressions: 72200, clicks: 3826, ctr: 5.3, conversions: 124, revenue: 7220, lastActivity: '8 hr ago', revShare: 30 },
  { id: 'pub-onaad', name: 'Onaad — Malayali Diaspora Daily', slug: 'onaad', domain: 'onaad.com', region: 'IN-Global', status: 'Active', widgets: 5, streams: 8, impressions: 142800, clicks: 7711, ctr: 5.4, conversions: 248, revenue: 14280, lastActivity: '1 min ago', revShare: 25 },
  { id: 'pub-malu', name: 'Maluvibe — Kerala Entertainment', slug: 'maluvibe', domain: 'maluvibe.in', region: 'IN', status: 'Active', widgets: 2, streams: 5, impressions: 88400, clicks: 5304, ctr: 6.0, conversions: 196, revenue: 8840, lastActivity: '24 min ago', revShare: 30 },
  { id: 'pub-edu', name: 'Edappally Community Network', slug: 'edappally-cn', domain: 'edappallycommunity.in', region: 'IN-KL', status: 'Paused', widgets: 1, streams: 2, impressions: 12400, clicks: 521, ctr: 4.2, conversions: 12, revenue: 1240, lastActivity: '3 days ago', revShare: 30 },
  { id: 'pub-kspb', name: 'Kerala Samajam Pearland Bay Area', slug: 'kspb', domain: 'kspb.org', region: 'US-CA', status: 'Active', widgets: 2, streams: 4, impressions: 46200, clicks: 2356, ctr: 5.1, conversions: 74, revenue: 4620, lastActivity: '14 hr ago', revShare: 30 },
];

LUK.sellers = [
  { id: 'sel-ang', name: 'Angadi Boutique', region: 'IN-KL', status: 'Active', products: 142, active: 128, pending: 4, clicks: 8420, conversions: 248, revenue: 18420, health: 2 },
  { id: 'sel-mul', name: 'Mulberry Silks Kochi', region: 'IN-KL', status: 'Active', products: 86, active: 82, pending: 2, clicks: 5210, conversions: 168, revenue: 22480, health: 1 },
  { id: 'sel-kal', name: 'Kalyan Threads', region: 'IN-KL', status: 'Active', products: 64, active: 60, pending: 0, clicks: 3840, conversions: 124, revenue: 14200, health: 0 },
  { id: 'sel-jhu', name: 'Jhumka House', region: 'IN-KL', status: 'Active', products: 124, active: 118, pending: 1, clicks: 6240, conversions: 198, revenue: 9420, health: 3 },
  { id: 'sel-amz', name: 'Amazon (Affiliate Imports)', region: 'Multi', status: 'Active', products: 384, active: 362, pending: 12, clicks: 14820, conversions: 412, revenue: 11240, health: 18 },
  { id: 'sel-myn', name: 'Myntra (Affiliate Imports)', region: 'IN', status: 'Active', products: 218, active: 204, pending: 8, clicks: 9420, conversions: 264, revenue: 8620, health: 6 },
  { id: 'sel-eli', name: 'Elite Boutique Bangalore', region: 'IN-KA', status: 'Active', products: 48, active: 44, pending: 2, clicks: 2410, conversions: 78, revenue: 12480, health: 1 },
  { id: 'sel-pad', name: 'Padmasree Designs', region: 'IN-KL', status: 'Pending', products: 22, active: 0, pending: 22, clicks: 0, conversions: 0, revenue: 0, health: 0 },
];

LUK.merchants = [
  { id: 'mer-amz', name: 'Amazon India', provider: 'Amazon Associates', region: 'IN', status: 'Active', products: 384, clicks: 14820, conversions: 412, revenue: 11240 },
  { id: 'mer-myn', name: 'Myntra', provider: 'CJ Affiliate', region: 'IN', status: 'Active', products: 218, clicks: 9420, conversions: 264, revenue: 8620 },
  { id: 'mer-aj', name: 'Ajio', provider: 'Impact', region: 'IN', status: 'Active', products: 142, clicks: 6240, conversions: 184, revenue: 6420 },
  { id: 'mer-fk', name: 'Flipkart', provider: 'Flipkart Affiliate', region: 'IN', status: 'Active', products: 98, clicks: 4810, conversions: 142, revenue: 4810 },
  { id: 'mer-ang', name: 'Angadi Boutique Direct', provider: 'Direct Merchant', region: 'IN-KL', status: 'Active', products: 142, clicks: 8420, conversions: 248, revenue: 18420 },
  { id: 'mer-ets', name: 'Etsy', provider: 'Awin', region: 'Multi', status: 'Active', products: 64, clicks: 2410, conversions: 64, revenue: 4820 },
];

LUK.looks = [
  { id: 'lk-1', title: "Sai Pallavi's pastel salwar at Premalu promotions", celebrity: 'Sai Pallavi', celId: 'cel-sai', category: 'Salwar', streams: ['Sai Pallavi Inspired Looks', 'Malayalam Actress Ethnicwear'], claim: 'Inspired by', status: 'Published', products: 6, impressions: 18420, clicks: 1156, ctr: 6.3, published: 'May 18, 2026', tone: '#E8C5A8' },
  { id: 'lk-2', title: "Dulquer's linen King of Kotha press tour", celebrity: 'Dulquer Salmaan', celId: 'cel-dulq', category: 'Mens Shirts', streams: ["Men's Celebrity Style"], claim: 'Similar', status: 'Published', products: 4, impressions: 14220, clicks: 824, ctr: 5.8, published: 'May 16, 2026', tone: '#C4A574' },
  { id: 'lk-3', title: "Nazriya's gold jhumkas — family pooja look", celebrity: 'Nazriya Nazim', celId: 'cel-naz', category: 'Jewelry', streams: ['Jhumkas & Statement Earrings', 'Sai Pallavi Inspired Looks'], claim: 'Inspired by', status: 'Published', products: 5, impressions: 16840, clicks: 1078, ctr: 6.4, published: 'May 14, 2026', tone: '#D4A84A' },
  { id: 'lk-4', title: "Kalyani's mustard Bro Daddy saree", celebrity: 'Kalyani Priyadarshan', celId: 'cel-kal', category: 'Saree', streams: ['Malayalam Actress Ethnicwear', 'Kerala Wedding Guest Looks'], claim: 'Inspired by', status: 'Published', products: 7, impressions: 12480, clicks: 712, ctr: 5.7, published: 'May 12, 2026', tone: '#C99A2C' },
  { id: 'lk-5', title: "Aishwarya's white kanchipuram for Onam 2026", celebrity: 'Aishwarya Lekshmi', celId: 'cel-aish', category: 'Saree', streams: ['Onam Fashion Picks 2026', 'Malayalam Actress Ethnicwear'], claim: 'Inspired by', status: 'Published', products: 8, impressions: 21240, clicks: 1428, ctr: 6.7, published: 'May 10, 2026', tone: '#F2E4D0' },
  { id: 'lk-6', title: "Fahadh's Aavesham casual streetwear", celebrity: 'Fahadh Faasil', celId: 'cel-fah', category: 'Mens Casual', streams: ["Men's Celebrity Style"], claim: 'Similar', status: 'Draft', products: 3, impressions: 0, clicks: 0, ctr: 0, published: '—', tone: '#5A5A5A' },
  { id: 'lk-7', title: "Onam sadhya guest look — beige tissue saree", celebrity: 'Multiple', celId: null, category: 'Saree', streams: ['Onam Fashion Picks 2026', 'Kerala Wedding Guest Looks'], claim: 'Inspired by', status: 'Published', products: 9, impressions: 24800, clicks: 1612, ctr: 6.5, published: 'May 8, 2026', tone: '#D4C8A8' },
  { id: 'lk-8', title: "Parvathy's office wear minimalism", celebrity: 'Parvathy Thiruvothu', celId: 'cel-par', category: 'Workwear', streams: ['Premium Boutique Picks'], claim: 'Inspired by', status: 'Published', products: 5, impressions: 8420, clicks: 421, ctr: 5.0, published: 'May 6, 2026', tone: '#8A7A6A' },
  { id: 'lk-9', title: "Nimisha's village wedding cotton saree", celebrity: 'Nimisha Sajayan', celId: 'cel-nim', category: 'Saree', streams: ['Kerala Wedding Guest Looks'], claim: 'Inspired by', status: 'Review', products: 4, impressions: 0, clicks: 0, ctr: 0, published: '—', tone: '#A8845C' },
  { id: 'lk-10', title: "Tovino's Minnal Murali off-duty hoodie", celebrity: 'Tovino Thomas', celId: 'cel-tov', category: 'Mens Casual', streams: ["Men's Celebrity Style"], claim: 'Similar', status: 'Published', products: 4, impressions: 6240, clicks: 280, ctr: 4.5, published: 'May 2, 2026', tone: '#4A3A2A' },
];

LUK.products = [
  { id: 'pr-1', title: 'Pastel pink cotton salwar set with embroidery', seller: 'Angadi Boutique', merchant: 'Angadi Boutique Direct', category: 'Salwar', streams: 2, price: 2899, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 6420, clicks: 412, ctr: 6.4, conversions: 14, revenue: 4060, tone: '#F2D4C8', img: 'salwar' },
  { id: 'pr-2', title: 'Beige linen oversized shirt — unisex', seller: 'Mulberry Silks Kochi', merchant: 'Myntra', category: 'Mens Shirts', streams: 1, price: 1499, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 4220, clicks: 246, ctr: 5.8, conversions: 8, revenue: 1192, tone: '#C9B894', img: 'shirt' },
  { id: 'pr-3', title: 'Gold-plated temple jhumka earrings — Kemp stones', seller: 'Jhumka House', merchant: 'Amazon India', category: 'Jewelry', streams: 3, price: 849, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 9420, clicks: 614, ctr: 6.5, conversions: 38, revenue: 3226, tone: '#D4A84A', img: 'jhumka' },
  { id: 'pr-4', title: 'Mustard silk saree with maroon border — Kanchipuram style', seller: 'Mulberry Silks Kochi', merchant: 'Angadi Boutique Direct', category: 'Saree', streams: 2, price: 6499, currency: 'INR', avail: 'Low stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 5210, clicks: 298, ctr: 5.7, conversions: 11, revenue: 7144, tone: '#C99A2C', img: 'saree' },
  { id: 'pr-5', title: 'Off-white kanchipuram saree with zari work', seller: 'Mulberry Silks Kochi', merchant: 'Angadi Boutique Direct', category: 'Saree', streams: 3, price: 8499, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 8420, clicks: 564, ctr: 6.7, conversions: 24, revenue: 20440, tone: '#F2E4D0', img: 'saree' },
  { id: 'pr-6', title: 'Beige leather loafers — handcrafted Kozhikode', seller: 'Elite Boutique Bangalore', merchant: 'Direct Merchant', category: 'Mens Shoes', streams: 1, price: 3299, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 2840, clicks: 162, ctr: 5.7, conversions: 6, revenue: 1976, tone: '#A8855C', img: 'shoes' },
  { id: 'pr-7', title: 'Oxidized silver jhumkas — affordable', seller: 'Jhumka House', merchant: 'Amazon India', category: 'Jewelry', streams: 2, price: 399, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 12480, clicks: 824, ctr: 6.6, conversions: 64, revenue: 2560, tone: '#A8A294', img: 'jhumka' },
  { id: 'pr-8', title: 'Tissue saree with gold border — sadhya special', seller: 'Angadi Boutique', merchant: 'Angadi Boutique Direct', category: 'Saree', streams: 2, price: 4299, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 7240, clicks: 484, ctr: 6.7, conversions: 19, revenue: 8160, tone: '#D4C8A8', img: 'saree' },
  { id: 'pr-9', title: 'Cream cotton kurta with thread embroidery', seller: 'Kalyan Threads', merchant: 'Myntra', category: 'Kurti', streams: 2, price: 1299, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 3820, clicks: 218, ctr: 5.7, conversions: 7, revenue: 909, tone: '#E8DCC0', img: 'kurti' },
  { id: 'pr-10', title: 'Dusty rose georgette saree — minimalist', seller: 'Angadi Boutique', merchant: 'Myntra', category: 'Saree', streams: 1, price: 2499, currency: 'INR', avail: 'In stock', approval: 'Pending', status: 'Pending', health: 'Unknown', impressions: 0, clicks: 0, ctr: 0, conversions: 0, revenue: 0, tone: '#D4A8A0', img: 'saree' },
  { id: 'pr-11', title: 'Black denim jacket — Tovino style', seller: 'Amazon (Affiliate Imports)', merchant: 'Amazon India', category: 'Mens Casual', streams: 1, price: 1799, currency: 'INR', avail: 'Out of stock', approval: 'Approved', status: 'Active', health: 'Out of stock', impressions: 1240, clicks: 21, ctr: 1.7, conversions: 0, revenue: 0, tone: '#2A2A2A', img: 'jacket' },
  { id: 'pr-12', title: 'Crystal-studded clutch — bridal accessory', seller: 'Padmasree Designs', merchant: 'Direct Merchant', category: 'Accessories', streams: 2, price: 1899, currency: 'INR', avail: 'In stock', approval: 'Pending', status: 'Pending', health: 'Unknown', impressions: 0, clicks: 0, ctr: 0, conversions: 0, revenue: 0, tone: '#E8E4D0', img: 'clutch' },
  { id: 'pr-13', title: 'Maroon velvet blouse — wedding ready', seller: 'Kalyan Threads', merchant: 'Angadi Boutique Direct', category: 'Blouse', streams: 2, price: 1899, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Healthy', impressions: 4220, clicks: 264, ctr: 6.3, conversions: 10, revenue: 1190, tone: '#7A1F1F', img: 'blouse' },
  { id: 'pr-14', title: 'Affordable jhumka set — 5 pairs', seller: 'Amazon (Affiliate Imports)', merchant: 'Amazon India', category: 'Jewelry', streams: 2, price: 599, currency: 'INR', avail: 'In stock', approval: 'Approved', status: 'Active', health: 'Image broken', impressions: 8420, clicks: 412, ctr: 4.9, conversions: 28, revenue: 1680, tone: '#B89860', img: 'jhumka' },
];

LUK.conversions = [
  { id: 'cv-1', provider: 'Amazon Associates', eventId: 'amz_8842x', trackCode: 'lk_kts_18420', publisher: 'Onaad', stream: 'Amazon Budget Finds', product: 'Oxidized silver jhumkas', seller: 'Jhumka House', order: '#A8842X', sale: 399, commission: 40, currency: 'INR', status: 'Approved', occurred: 'May 25, 14:32', received: 'May 26, 09:14' },
  { id: 'cv-2', provider: 'Impact', eventId: 'imp_p9123', trackCode: 'lk_kts_18421', publisher: 'Maluvibe', stream: 'Malayalam Actress Ethnicwear', product: 'Tissue saree with gold border', seller: 'Angadi Boutique', order: 'ANG-9123', sale: 4299, commission: 645, currency: 'INR', status: 'Approved', occurred: 'May 25, 11:48', received: 'May 25, 11:51' },
  { id: 'cv-3', provider: 'CJ Affiliate', eventId: 'cj_5582m', trackCode: 'lk_kts_18419', publisher: 'Kerala Samajam NY', stream: 'Onam Fashion Picks 2026', product: 'Cream cotton kurta', seller: 'Kalyan Threads', order: 'MYN-5582M', sale: 1299, commission: 130, currency: 'INR', status: 'Pending', occurred: 'May 25, 10:22', received: 'May 25, 10:24' },
  { id: 'cv-4', provider: 'Direct Merchant', eventId: 'ang_7741', trackCode: 'lk_kts_18415', publisher: 'KCT Toronto', stream: 'Kerala Wedding Guest Looks', product: 'Mustard silk saree', seller: 'Mulberry Silks Kochi', order: 'MUL-7741', sale: 6499, commission: 974, currency: 'INR', status: 'Approved', occurred: 'May 25, 08:14', received: 'May 25, 08:14' },
  { id: 'cv-5', provider: 'Amazon Associates', eventId: 'amz_4421k', trackCode: 'lk_kts_18411', publisher: 'Onaad', stream: 'Amazon Budget Finds', product: 'Affordable jhumka set', seller: 'Amazon Imports', order: '#A4421K', sale: 599, commission: 60, currency: 'INR', status: 'Approved', occurred: 'May 24, 22:08', received: 'May 25, 09:14' },
  { id: 'cv-6', provider: 'Manual', eventId: '—', trackCode: '—', publisher: 'Unattributed', stream: '—', product: '—', seller: '—', order: 'CSV-2026-05-IMPORT', sale: 12480, commission: 1248, currency: 'INR', status: 'Unattributed', occurred: 'May 24, —', received: 'May 24, 18:00' },
  { id: 'cv-7', provider: 'Impact', eventId: 'imp_p9088', trackCode: 'lk_kts_18408', publisher: 'Houston Malayali', stream: 'Sai Pallavi Inspired Looks', product: 'Pastel pink cotton salwar', seller: 'Angadi Boutique', order: 'ANG-9088', sale: 2899, commission: 435, currency: 'INR', status: 'Approved', occurred: 'May 24, 16:42', received: 'May 24, 16:44' },
  { id: 'cv-8', provider: 'CJ Affiliate', eventId: 'cj_5511m', trackCode: 'lk_kts_18402', publisher: 'KCT Toronto', stream: 'Jhumkas & Statement Earrings', product: 'Gold-plated temple jhumka', seller: 'Jhumka House', order: 'MYN-5511M', sale: 849, commission: 85, currency: 'INR', status: 'Reversed', occurred: 'May 23, 11:14', received: 'May 24, 09:00' },
];

LUK.health = [
  { id: 'h-1', severity: 'critical', kind: 'Broken affiliate link', subject: 'Black denim jacket — Tovino style', detail: 'Amazon URL returns 404 since May 24', seller: 'Amazon (Affiliate Imports)', detected: '36 hr ago', impact: '1,240 impressions wasted' },
  { id: 'h-2', severity: 'critical', kind: 'Out of stock', subject: 'Black denim jacket — Tovino style', detail: 'Stock check failed 3 consecutive runs', seller: 'Amazon (Affiliate Imports)', detected: '36 hr ago', impact: '0 conversions / 21 clicks' },
  { id: 'h-3', severity: 'warning', kind: 'Image broken', subject: 'Affordable jhumka set — 5 pairs', detail: 'Primary image returns 403', seller: 'Amazon (Affiliate Imports)', detected: '4 hr ago', impact: 'Card showing placeholder on 14 sites' },
  { id: 'h-4', severity: 'warning', kind: 'High clicks, zero conversions', subject: 'Crystal-studded clutch — bridal', detail: '824 clicks · 0 conversions over 14 days', seller: 'Padmasree Designs', detected: '2 hr ago', impact: 'Possible tracking issue' },
  { id: 'h-5', severity: 'info', kind: 'Postback delayed', subject: 'CJ Affiliate postback queue', detail: 'Avg delay 14 min over last hour (normal: 3 min)', seller: '—', detected: '40 min ago', impact: '6 conversions pending attribution' },
  { id: 'h-6', severity: 'warning', kind: 'Inactive publisher', subject: 'Edappally Community Network', detail: 'No widget loads in 72 hours', seller: '—', detected: '8 hr ago', impact: 'Domain may have removed embed' },
  { id: 'h-7', severity: 'info', kind: 'Affiliate URL invalid', subject: '3 products with malformed tags', detail: 'Sub-ID parameter missing', seller: 'Kalyan Threads', detected: '12 hr ago', impact: 'Conversions may not attribute' },
];

LUK.urls = [
  { domain: 'onaad.com', url: '/onam-2026-style-guide', loads: 14820, impressions: 38420, viewable: 30736, clicks: 2421, ctr: 6.3, conversions: 78, revenue: 5840 },
  { domain: 'maluvibe.in', url: '/sai-pallavi-premalu-style', loads: 9420, impressions: 24820, viewable: 19856, clicks: 1612, ctr: 6.5, conversions: 54, revenue: 4220 },
  { domain: 'keralasamajamny.org', url: '/community/onam-2026', loads: 8210, impressions: 22480, viewable: 17984, clicks: 1248, ctr: 5.6, conversions: 38, revenue: 3220 },
  { domain: 'kctcanada.ca', url: '/wedding-season-guide', loads: 7240, impressions: 19840, viewable: 15872, clicks: 1124, ctr: 5.7, conversions: 42, revenue: 2840 },
  { domain: 'onaad.com', url: '/dulquer-king-of-kotha-press', loads: 6420, impressions: 16240, viewable: 12992, clicks: 824, ctr: 5.1, conversions: 22, revenue: 1840 },
  { domain: 'malayalinj.org', url: '/events/onam-sadhya-2026', loads: 5840, impressions: 14820, viewable: 11856, clicks: 712, ctr: 4.8, conversions: 24, revenue: 1640 },
  { domain: 'sicportal.co.uk', url: '/celebrity-style/nazriya-jhumkas', loads: 4820, impressions: 12420, viewable: 9936, clicks: 624, ctr: 5.0, conversions: 21, revenue: 1420 },
  { domain: 'maluvibe.in', url: '/fashion/kalyani-mustard-saree', loads: 3820, impressions: 9420, viewable: 7536, clicks: 482, ctr: 5.1, conversions: 14, revenue: 980 },
];

// Time series — 30 days of mock metrics
LUK.timeseries = (function () {
  const out = { impressions: [], clicks: [], conversions: [], revenue: [], ctr: [], viewability: [] };
  let base = 24000;
  const today = new Date('2026-05-26');
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const date = d.toISOString().slice(0, 10);
    const wobble = Math.sin(i * 0.7) * 4000 + (Math.cos(i * 0.3) * 2000);
    const trend = (30 - i) * 380;
    const imp = Math.max(8000, Math.round(base + wobble + trend));
    const ctr = 4.4 + Math.sin(i * 0.4) * 0.8 + (Math.random() * 0.3);
    const clk = Math.round(imp * ctr / 100);
    const cvRate = 2.4 + Math.cos(i * 0.5) * 0.5;
    const cv = Math.round(clk * cvRate / 100);
    const rev = Math.round(cv * (180 + Math.sin(i) * 40));
    const view = 76 + Math.sin(i * 0.3) * 6;
    out.impressions.push({ date, v: imp });
    out.clicks.push({ date, v: clk });
    out.conversions.push({ date, v: cv });
    out.revenue.push({ date, v: rev });
    out.ctr.push({ date, v: +ctr.toFixed(2) });
    out.viewability.push({ date, v: +view.toFixed(1) });
  }
  return out;
})();

LUK.metrics = {
  publishers: { total: 24, active: 22, delta: '+3 this month' },
  widgets: { total: 38, active: 36, delta: '+5 this month' },
  sellers: { total: 86, active: 78, delta: '+12 this month' },
  products: { total: 1124, active: 1042, delta: '+148 this month' },
  impressions: { total: 842180, delta: '+18.4%' },
  viewable: { total: 642560, rate: 76.3, delta: '+2.1pp' },
  clicks: { total: 41208, delta: '+22.8%' },
  ctr: { v: 4.89, delta: '+0.3pp' },
  conversions: { total: 1284, delta: '+31.2%' },
  cvRate: { v: 3.11, delta: '+0.4pp' },
  revenue: { total: 184220, currency: 'INR', delta: '+28.4%' },
  broken: { total: 14, delta: '+3 today' },
  pending: { total: 28, delta: '8 over 48hr' },
};

LUK.categories = [
  { id: 'cat-fash', name: 'Fashion', slug: 'fashion', parent: null, children: [
    { id: 'cat-women', name: 'Women', slug: 'women', parent: 'cat-fash', children: [
      { id: 'cat-salwar', name: 'Salwar', slug: 'salwar', parent: 'cat-women', children: [] },
      { id: 'cat-kurti', name: 'Kurti', slug: 'kurti', parent: 'cat-women', children: [] },
      { id: 'cat-saree', name: 'Saree', slug: 'saree', parent: 'cat-women', children: [] },
      { id: 'cat-jewelry', name: 'Jewelry', slug: 'jewelry', parent: 'cat-women', children: [] },
      { id: 'cat-blouse', name: 'Blouse', slug: 'blouse', parent: 'cat-women', children: [] },
      { id: 'cat-sandals', name: 'Sandals', slug: 'sandals', parent: 'cat-women', children: [] },
    ]},
    { id: 'cat-men', name: 'Men', slug: 'men', parent: 'cat-fash', children: [
      { id: 'cat-shirts', name: 'Shirts', slug: 'shirts', parent: 'cat-men', children: [] },
      { id: 'cat-shoes', name: 'Shoes', slug: 'shoes', parent: 'cat-men', children: [] },
      { id: 'cat-watches', name: 'Watches', slug: 'watches', parent: 'cat-men', children: [] },
    ]},
    { id: 'cat-kids', name: 'Kids', slug: 'kids', parent: 'cat-fash', children: [
      { id: 'cat-kids-eth', name: 'Ethnicwear', slug: 'kids-ethnic', parent: 'cat-kids', children: [] },
    ]},
  ]},
  { id: 'cat-fest', name: 'Festival Wear', slug: 'festival-wear', parent: null, children: [] },
  { id: 'cat-wed', name: 'Wedding Guest', slug: 'wedding-guest', parent: null, children: [] },
  { id: 'cat-movie', name: 'Movie Looks', slug: 'movie-looks', parent: null, children: [] },
  { id: 'cat-work', name: 'Workwear', slug: 'workwear', parent: null, children: [] },
  { id: 'cat-acc', name: 'Accessories', slug: 'accessories', parent: null, children: [] },
];

LUK.affiliateProviders = [
  { id: 'ap-amz', name: 'Amazon Associates', type: 'Amazon', region: 'IN', status: 'Active', products: 384, clicks: 14820, conversions: 412, lastSync: '12 min ago', health: 'Healthy' },
  { id: 'ap-imp', name: 'Impact', type: 'Network', region: 'Multi', status: 'Active', products: 242, clicks: 9420, conversions: 268, lastSync: '4 min ago', health: 'Healthy' },
  { id: 'ap-cj', name: 'CJ Affiliate', type: 'Network', region: 'Multi', status: 'Active', products: 198, clicks: 7240, conversions: 184, lastSync: '14 min ago', health: 'Delayed' },
  { id: 'ap-fk', name: 'Flipkart Affiliate', type: 'Direct', region: 'IN', status: 'Active', products: 98, clicks: 4810, conversions: 142, lastSync: '1 hr ago', health: 'Healthy' },
  { id: 'ap-dir', name: 'Direct Merchants', type: 'Direct', region: 'IN-KL', status: 'Active', products: 286, clicks: 12480, conversions: 392, lastSync: '2 min ago', health: 'Healthy' },
  { id: 'ap-awn', name: 'Awin', type: 'Network', region: 'EU/Multi', status: 'Active', products: 64, clicks: 2410, conversions: 64, lastSync: '38 min ago', health: 'Healthy' },
];
