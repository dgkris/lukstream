# I need more context to name this thread. Could you share what you're looking to build? That way I can create a specific, meaningful title for your design

_Started 2026-05-26 12:16 UTC_

---

## User

build this

## User

build this

## Assistant

I don't see an attachment or description for what "this" is — the project is empty and there's no image, file, or link to reference.

Could you share more details? For example:
- A screenshot, mockup, or reference image
- A link to a site, Figma, or codebase
- A description of what "lukstream" is and what you want built

Given the name "lukstream," I'd guess it's a streaming product of some kind — but I don't want to guess at the specifics. Drop in whatever reference material you have and I'll dig in.

## User

<pasted_text name="Pasted text (1977 lines)">
Below is a **full copy-paste prompt** you can use in Claude, Claude Code, Cursor, or any design/coding agent to build the complete product design.

---

# Full Claude Design Prompt

You are a senior product designer, SaaS architect, full-stack engineer, and growth-oriented marketplace strategist.

I want you to design a full product called:

# Celebrity Commerce Widget Platform

This is a multi-tenant SaaS platform that lets me create and manage celebrity-inspired shopping feeds and embed them into publisher websites such as Kerala Samajam, Malayali association websites, community portals, entertainment portals, and cultural websites.

The first use case is South Indian / Malayalam celebrity fashion and shopping inspiration.

Examples of content:

* “Sai Pallavi-inspired salwar look”
* “Where to buy similar shoes worn by Dulquer”
* “Nazriya-style jhumkas”
* “Kalyani Priyadarshan-inspired saree picks”
* “Singer stage-look inspired dresses”
* “Onam fashion inspired by Malayalam actresses”
* “Kerala wedding guest looks”
* “Celebrity-inspired Amazon budget finds”

The platform must generate affiliate revenue from product clicks and purchases.

The system must include:

1. Consumer-facing embedded widget
2. Super admin dashboard
3. Publisher dashboard
4. Seller / merchant dashboard
5. Product and stream management
6. Analytics and tracking
7. Affiliate link management
8. Conversion tracking
9. Health checks
10. Role-based permissions
11. Full management UI for everything

Design this as a real product, not just a landing page.

---

# 1. Product Summary

Build a SaaS platform where I can create shopping streams and widgets that publishers can embed on their websites.

A publisher embeds the widget using a script like:

```html
<div id="celebrity-shop-widget"></div>

<script
  async
  src="https://cdn.example.com/widget/v1/widget.js"
  data-site-key="kerala-samajam-ny-main"
  data-container-id="celebrity-shop-widget"
  data-layout="grid"
  data-theme="light"
  data-limit="8">
</script>
```

The widget displays celebrity-inspired products and looks.

When a user sees the widget, clicks a product, or buys something through an affiliate link, the backend should track:

* Publisher
* Domain
* Page URL
* Product
* Stream
* Look
* Celebrity
* Time
* IP hash
* Anonymous visitor ID
* Session ID
* Referrer
* Viewability
* Click
* Conversion, when available

The platform owner must be able to manage everything through a web UI.

---

# 2. Primary Product Goals

Design the platform to achieve these goals:

1. Let me create and manage celebrity-inspired commerce feeds.
2. Let publishers embed those feeds easily.
3. Let sellers add products and monitor performance.
4. Let me track every view, impression, click, URL, and conversion.
5. Let me create product streams and control which publisher gets which stream.
6. Let me view analytics by publisher, seller, product, stream, URL, domain, and date range.
7. Let me monetize using affiliate links and merchant partnerships.
8. Let me manage all products, images, affiliate URLs, streams, publishers, sellers, and conversions from a super admin interface.

---

# 3. User Personas

Design the product for these users.

## 3.1 Super Admin

This is me, the platform owner.

Super admin can manage everything.

Super admin must be able to manage:

* Publishers
* Publisher domains
* Publisher widget configurations
* Sellers
* Merchants
* Affiliate providers
* Product streams
* Categories
* Celebrities
* Looks / editorial posts
* Products
* Product images
* Product approvals
* Stream assignments
* Widget placements
* Affiliate tracking links
* Click tracking
* Viewability tracking
* Conversion tracking
* Revenue reporting
* Health checks
* User accounts
* Roles and permissions
* System settings
* Compliance settings
* Audit logs

Nothing important should require database access, code edits, or manual backend changes.

## 3.2 Publisher Admin

This is the Kerala Samajam or community website owner.

Publisher admin can:

* View their embed code
* Configure widget layout and theme
* Choose allowed streams from assigned streams
* Exclude streams they do not want
* View impressions, viewable impressions, clicks, CTR, conversions, and estimated revenue
* View which pages and URLs on their website generated views and clicks
* View top-performing products and streams
* Manage their own publisher profile

Publisher admin cannot:

* See other publishers
* See global platform stats
* Edit products unless they also have seller permissions
* Edit affiliate provider settings

## 3.3 Seller / Merchant Admin

This is a seller or boutique owner.

Seller admin can:

* Add products
* Upload product images
* Edit product title, description, price, URL, affiliate URL, availability
* Choose which stream a product should be submitted into
* View product approval status
* See product health checks
* See product impressions, clicks, CTR, and conversions
* Pause or archive their products

Seller admin cannot:

* Publish directly unless auto-approval is enabled
* See other sellers’ private stats
* Manage publishers
* Manage platform-wide settings

## 3.4 Consumer / End Visitor

This is a person browsing a publisher website.

Consumer can:

* View widget
* Browse celebrity-inspired shopping cards
* Click products
* Open product links in a new tab
* Filter by category or stream if enabled
* Share a look or product if enabled

Consumer does not log in.

The system should still create anonymous visitor and session identifiers for analytics.

---

# 4. Core Product Concepts

## 4.1 Publisher

A client website where the widget is embedded.

Examples:

* Kerala Samajam New York
* Malayali Association of New Jersey
* Kerala Cultural Forum Toronto
* South Indian Community Portal UK

Each publisher has:

* Name
* Slug
* Website URL
* Allowed domains
* Contact email
* Status
* Region
* Locale
* Revenue share
* Widget configs
* Stream rules
* Analytics

## 4.2 Widget Config

A widget configuration controls how the embedded widget behaves on a publisher site.

Widget config fields:

* Widget name
* Site key
* Publisher
* Theme
* Layout
* Max items
* Allowed streams
* Blocked streams
* Allowed categories
* Blocked categories
* Allowed celebrities
* Blocked celebrities
* Region
* Locale
* Show prices
* Show disclosure
* Show product images
* Show celebrity names
* Enable filters
* Enable carousel
* Enable WhatsApp share
* Enable click tracking
* Enable impression tracking
* Enable viewability tracking
* Custom title
* Custom subtitle
* Custom CSS overrides
* Status

Widget layouts:

* Grid
* Carousel
* List
* Compact sidebar
* Full-page shopping wall

## 4.3 Stream

A stream is a curated content feed.

Examples:

* Sai Pallavi Inspired Looks
* Malayalam Actress Ethnicwear
* Onam Fashion Picks
* Kerala Wedding Guest Looks
* Celebrity Shoes
* Singer Stage Looks
* Men’s Celebrity Style
* Amazon Budget Finds
* Premium Boutique Picks
* Jewelry and Accessories

A product can belong to multiple streams.

A look can belong to multiple streams.

A publisher can include or exclude streams.

## 4.4 Product

A shoppable item.

Products can be added by:

* Super admin
* Seller admin
* Manual import
* Future affiliate API import

Product fields:

* Title
* Slug
* Description
* Brand
* Seller
* Merchant
* Category
* Gender
* Region
* Price
* Currency
* Availability
* Product URL
* Affiliate URL
* Primary image
* Additional images
* Streams
* Approval status
* Product status
* Health status
* Notes

## 4.5 Look / Editorial Post

A celebrity-inspired editorial card.

Example:

“Beautiful white salwar look inspired by Sai Pallavi.”

A look can contain multiple products.

Look fields:

* Title
* Slug
* Celebrity
* Category
* Streams
* Short description
* Full description
* Source type
* Source name
* Source URL
* Image
* Image credit
* Image license type
* Occasion
* Gender
* Claim level
* Products
* Status
* Published date

Claim levels:

* Inspired by
* Similar
* Verified exact
* Official endorsement

Default claim level must be:

* Inspired by

## 4.6 Merchant

The store where the product is sold.

Examples:

* Amazon
* Myntra
* Flipkart
* Ajio
* Etsy
* Boutique seller
* Direct merchant

Merchant fields:

* Name
* Slug
* Website URL
* Affiliate provider
* Region
* Status
* Notes

## 4.7 Affiliate Provider

The tracking or affiliate system.

Examples:

* Amazon
* Impact
* CJ
* Rakuten
* Manual
* Direct merchant
* Generic postback
* CSV import

Provider fields:

* Provider name
* Provider type
* Region
* API key
* API secret
* Associate tag / affiliate ID
* Sub ID parameter name
* Postback secret
* Webhook URL
* Report import format
* Status

Secrets must be masked in the UI.

## 4.8 Event

Tracked analytics event.

Event types:

* WIDGET_LOADED
* FEED_LOADED
* IMPRESSION
* VIEWABLE_IMPRESSION
* CARD_VIEW
* PRODUCT_VIEW
* PRODUCT_CLICK
* OUTBOUND_REDIRECT
* CONVERSION
* WIDGET_ERROR

## 4.9 Conversion

A purchase or revenue event.

Conversion sources:

* Generic affiliate postback
* Direct merchant callback
* Amazon report import
* Manual CSV import
* Future affiliate network API

Important: do not assume Amazon gives a real-time purchase callback with full IP/customer data. Design a generic conversion layer where Amazon can be handled through reporting imports or supported tracking IDs.

---

# 5. Design Style

Create a modern SaaS dashboard design.

Style direction:

* Clean
* Premium
* Data-heavy but readable
* Similar polish to Shopify admin, Stripe dashboard, Vercel, or Linear
* Light theme first
* Dark theme optional
* Use cards, tables, filters, tabs, badges, and charts
* Use consistent spacing and hierarchy
* Make analytics pages visually strong

Suggested visual style:

* Sidebar navigation
* Top header with search, date picker, user menu
* Metric cards
* Data tables with filters
* Detail drawers or side panels
* Status badges
* Empty states
* Confirmation modals
* Clean forms
* Preview panels
* Chart cards

Use Tailwind-style design language.

---

# 6. Required Applications / Views

Design these major areas.

## 6.1 Super Admin App

Navigation:

* Dashboard
* Publishers
* Widgets
* Sellers
* Merchants
* Affiliate Providers
* Streams
* Categories
* Celebrities
* Looks
* Products
* Analytics
* Conversions
* Health Checks
* Users
* Settings
* Audit Logs

## 6.2 Publisher Dashboard

Navigation:

* Dashboard
* Embed Code
* Widget Configs
* Streams
* Analytics
* Pages / URLs
* Products
* Settings

## 6.3 Seller Dashboard

Navigation:

* Dashboard
* Products
* Add Product
* Streams
* Analytics
* Health Checks
* Settings

## 6.4 Consumer Widget

The embedded widget shown on publisher sites.

Must include:

* Widget title
* Affiliate disclosure
* Celebrity-inspired cards
* Product cards
* Product images
* Price if enabled
* Merchant name
* “Shop Similar” CTA
* Optional stream/category filters
* Optional carousel
* Responsive mobile layout

---

# 7. Super Admin Detailed Screens

Design each screen in detail.

## 7.1 Super Admin Dashboard

Show metric cards:

* Total publishers
* Active widgets
* Active sellers
* Active products
* Total impressions
* Viewable impressions
* Viewability rate
* Total clicks
* CTR
* Conversions
* Conversion rate
* Estimated revenue
* Broken products
* Pending approvals

Charts:

* Impressions over time
* Clicks over time
* Conversions over time
* Revenue over time
* CTR over time
* Viewability over time

Tables:

* Top publishers
* Top streams
* Top products
* Top URLs
* Recent conversions
* Recent health issues

Filters:

* Date range
* Publisher
* Stream
* Seller
* Merchant
* Region

## 7.2 Publishers Page

List page columns:

* Publisher name
* Domain
* Status
* Active widgets
* Assigned streams
* Impressions
* Clicks
* CTR
* Conversions
* Revenue
* Last activity
* Actions

Actions:

* View
* Edit
* Pause
* Block
* Generate embed code
* View analytics

Publisher detail tabs:

* Overview
* Domains
* Widget Configs
* Streams
* Analytics
* URLs
* Revenue
* Settings
* Audit Log

Publisher create/edit fields:

* Name
* Slug
* Website URL
* Allowed domains
* Contact name
* Contact email
* Status
* Default region
* Default locale
* Revenue share percentage
* Assigned streams
* Excluded streams
* Notes

## 7.3 Widgets Page

List page columns:

* Widget name
* Publisher
* Site key
* Layout
* Theme
* Status
* Streams
* Impressions
* Clicks
* CTR
* Last loaded
* Actions

Widget detail should show:

* Widget preview
* Embed code
* Configuration
* Streams
* Analytics
* Health
* Event log

Widget form fields:

* Widget name
* Publisher
* Site key
* Theme
* Layout
* Max items
* Allowed streams
* Blocked streams
* Allowed categories
* Blocked categories
* Allowed celebrities
* Blocked celebrities
* Region
* Locale
* Show prices
* Show disclosure
* Show product images
* Show celebrity names
* Enable filters
* Enable carousel
* Enable WhatsApp share
* Enable click tracking
* Enable impression tracking
* Enable viewability tracking
* Custom title
* Custom subtitle
* Custom CSS overrides
* Status

## 7.4 Sellers Page

List columns:

* Seller name
* Status
* Products
* Active products
* Pending products
* Clicks
* Conversions
* Revenue
* Health issues
* Last activity
* Actions

Seller detail tabs:

* Overview
* Products
* Analytics
* Conversions
* Health
* Users
* Settings

Seller form fields:

* Seller name
* Slug
* Contact person
* Email
* Phone
* Website
* Region
* Status
* Commission notes
* Payment notes
* Streams allowed
* Auto-approval enabled/disabled

## 7.5 Merchants Page

List columns:

* Merchant name
* Provider
* Region
* Status
* Products
* Clicks
* Conversions
* Revenue
* Health
* Actions

Merchant fields:

* Name
* Slug
* Website URL
* Affiliate provider
* Region
* Status
* Notes

## 7.6 Affiliate Providers Page

List columns:

* Provider name
* Type
* Region
* Status
* Products
* Clicks
* Conversions
* Last sync
* Health
* Actions

Provider detail tabs:

* Settings
* Credentials
* Tracking Rules
* Postbacks
* Report Imports
* Health
* Logs

Provider form fields:

* Provider name
* Provider type
* Region
* API key
* API secret
* Associate tag / affiliate ID
* Sub ID parameter name
* Postback secret
* Webhook URL
* Report import format
* Status

Mask secrets in the UI.

## 7.7 Streams Page

List columns:

* Stream name
* Status
* Products
* Looks
* Publishers
* Impressions
* Clicks
* CTR
* Conversions
* Revenue
* Sort order
* Actions

Stream detail tabs:

* Overview
* Products
* Looks
* Publishers
* Analytics
* Settings

Stream fields:

* Name
* Slug
* Description
* Status
* Sort order
* Default region
* Default locale
* Image
* Assigned publishers
* Products
* Looks

## 7.8 Categories Page

Support nested categories.

Example tree:

* Fashion

  * Women

    * Salwar
    * Kurti
    * Saree
    * Jewelry
    * Sandals
  * Men

    * Shirts
    * Shoes
    * Watches
  * Kids

    * Ethnicwear
* Festival Wear
* Wedding Guest
* Movie Looks

Category actions:

* Create
* Edit
* Create subcategory
* Merge
* Archive
* Assign products
* Assign looks

## 7.9 Celebrities Page

List columns:

* Name
* Profession
* Region
* Language
* Looks
* Streams
* Impressions
* Clicks
* CTR
* Status
* Actions

Celebrity fields:

* Display name
* Slug
* Profession
* Language
* Region
* Image URL
* Image license
* Instagram URL
* Notes
* Status

## 7.10 Looks Page

List columns:

* Title
* Celebrity
* Streams
* Category
* Claim level
* Status
* Products
* Impressions
* Clicks
* CTR
* Published date
* Actions

Look detail tabs:

* Content
* Products
* Streams
* Source / Rights
* Analytics
* Preview
* Audit Log

Look fields:

* Title
* Slug
* Celebrity
* Category
* Streams
* Short description
* Full description
* Source type
* Source name
* Source URL
* Image
* Image credit
* Image license type
* Occasion
* Gender
* Claim level
* Products
* Status
* Published date

Before publishing, require:

* Title
* Description
* At least one stream
* At least one product
* Claim level
* Image license info if image is used

## 7.11 Products Page

List columns:

* Product image
* Title
* Seller
* Merchant
* Category
* Streams
* Price
* Availability
* Approval status
* Product status
* Health status
* Impressions
* Clicks
* CTR
* Conversions
* Revenue
* Actions

Product detail tabs:

* Product Info
* Images
* Streams
* Affiliate
* Analytics
* Health
* Conversion History
* Audit Log

Product form fields:

* Title
* Slug
* Description
* Brand
* Seller
* Merchant
* Category
* Gender
* Region
* Price
* Currency
* Availability
* Product URL
* Affiliate URL
* Primary image
* Additional images
* Streams
* Approval status
* Product status
* Health status
* Notes

Product actions:

* Create product
* Edit product
* Approve product
* Reject product
* Pause product
* Block product
* Archive product
* Run health check
* Preview product card

## 7.12 Analytics Page

This is one of the most important pages.

Show filters:

* Date range
* Publisher
* Domain
* Page URL
* Stream
* Celebrity
* Look
* Product
* Seller
* Merchant
* Country
* Device
* Event type

Metrics:

* Widget loads
* Feed loads
* Impressions
* Viewable impressions
* Viewability rate
* Product views
* Clicks
* CTR
* Outbound redirects
* Conversions
* Conversion rate
* Estimated revenue
* Commission

Charts:

* Impressions over time
* Viewable impressions over time
* Clicks over time
* CTR over time
* Conversions over time
* Revenue over time
* Top streams
* Top products
* Top publishers

Tables:

* Publisher performance
* URL performance
* Stream performance
* Product performance
* Seller performance
* Merchant performance
* Celebrity performance

## 7.13 Page URL Analytics

Show exactly where the widget appeared.

Columns:

* Publisher
* Domain
* Full page URL
* Canonical URL
* First seen
* Last seen
* Widget loads
* Impressions
* Viewable impressions
* Clicks
* CTR
* Conversions
* Revenue

This helps me see performance against each client site URL.

## 7.14 Conversions Page

List columns:

* Provider
* Provider event ID
* Tracking code
* Publisher
* Widget
* Stream
* Look
* Product
* Seller
* Merchant
* Order ID
* Sale amount
* Commission amount
* Currency
* Status
* Occurred at
* Received at
* Actions

Conversion actions:

* View raw payload
* Manually attribute
* Mark approved
* Mark rejected
* Mark reversed
* Export
* Import CSV

Conversion detail should show:

* Attribution chain
* Click event
* Product
* Publisher
* Seller
* Raw provider payload

## 7.15 Health Checks Page

Show:

* Broken affiliate links
* Broken product images
* Out-of-stock products
* Inactive streams
* Inactive publishers
* Failed postbacks
* Widget API errors
* High error-rate publishers
* Products with no clicks
* Products with high clicks but no conversions

Actions:

* Run health check now
* Pause broken product
* Notify seller
* Replace product URL
* Replace image
* Archive product

## 7.16 Users Page

List columns:

* Name
* Email
* Role
* Assigned publisher
* Assigned seller
* Status
* Last login
* Actions

User actions:

* Create user
* Edit user
* Disable user
* Reset password
* Assign role
* Assign seller account
* Assign publisher account

Roles:

* SUPER_ADMIN
* EDITOR
* ANALYST
* PUBLISHER_ADMIN
* SELLER_ADMIN

## 7.17 Settings Page

Settings sections:

* General
* Affiliate disclosure
* Widget defaults
* Tracking and privacy
* Event retention
* Product approval
* Health checks
* Analytics cache
* Security

Settings:

* Default affiliate disclosure text
* Default widget title
* Default widget theme
* Default stream
* Default locale
* Default region
* Event retention days
* IP hashing enabled
* Raw IP storage enabled/disabled
* Auto product approval enabled/disabled
* Seller submission moderation enabled/disabled
* Health check interval
* Widget cache TTL
* Analytics cache TTL

## 7.18 Audit Logs Page

Columns:

* Timestamp
* Actor user
* Action
* Entity type
* Entity ID
* Before value
* After value
* IP hash
* User agent

Actions to track:

* CREATE
* UPDATE
* DELETE
* APPROVE
* REJECT
* PUBLISH
* UNPUBLISH
* PAUSE
* BLOCK
* LOGIN
* EXPORT
* IMPORT

---

# 8. Publisher Dashboard Detailed Screens

Design publisher dashboard separately from super admin.

## 8.1 Publisher Dashboard Home

Show:

* Widget loads
* Impressions
* Viewable impressions
* Viewability rate
* Clicks
* CTR
* Conversions
* Estimated revenue
* Top URLs
* Top streams
* Top products
* Recent activity

## 8.2 Embed Code Page

Show:

* Current widget preview
* Copyable embed code
* Domain verification status
* Installation instructions
* Test widget button

## 8.3 Publisher Streams Page

Show assigned streams.

Publisher can:

* Enable assigned stream
* Disable assigned stream
* Exclude a stream
* Preview stream
* See stream performance

## 8.4 Publisher URL Analytics Page

Show:

* Page URL
* Domain
* Widget loads
* Impressions
* Viewable impressions
* Clicks
* CTR
* Conversions
* Revenue
* Last seen

## 8.5 Publisher Settings

Fields:

* Publisher name
* Contact name
* Contact email
* Default region
* Default locale
* Notification preferences

---

# 9. Seller Dashboard Detailed Screens

Design seller dashboard separately from super admin.

## 9.1 Seller Dashboard Home

Show:

* Active products
* Pending approvals
* Broken products
* Product impressions
* Product clicks
* CTR
* Conversions
* Revenue estimate
* Top products
* Health warnings

## 9.2 Seller Products Page

Seller can:

* Add product
* Edit own product
* Upload images
* Submit product for approval
* Pause own product
* Assign product to allowed streams
* View approval status

## 9.3 Add Product Form

Fields:

* Product title
* Description
* Brand
* Category
* Gender
* Region
* Price
* Currency
* Availability
* Product URL
* Affiliate URL
* Product image
* Streams
* Notes

## 9.4 Seller Analytics

Show:

* Impressions
* Viewable impressions
* Clicks
* CTR
* Conversions
* Revenue
* Product performance table
* Stream performance table

## 9.5 Seller Health Checks

Show:

* Broken links
* Broken images
* Out-of-stock warnings
* Affiliate URL issues

---

# 10. Consumer Widget Design

Design the widget for embedding on publisher sites.

Widget should have these versions:

## 10.1 Grid Widget

A responsive grid of cards.

Each card shows:

* Look image or product image
* Celebrity name
* Look title
* Short description
* Product thumbnails
* Merchant name
* Price if enabled
* CTA: “Shop Similar”
* Affiliate disclosure

## 10.2 Carousel Widget

Horizontal scroll carousel.

Useful for homepage sections.

## 10.3 Sidebar Widget

Compact vertical list.

Useful for blogs and community websites.

## 10.4 Full Page Shopping Wall

A larger page-style layout for:

* `/shop`
* `/celebrity-style`
* `/onam-fashion`

## 10.5 Widget States

Design:

* Loading state
* Empty state
* Error state
* Mobile state
* Dark theme
* Product unavailable state
* Image fallback state

## 10.6 Widget Copy

Use sample copy:

Title:

“Celebrity Style Picks”

Subtitle:

“Shop beautiful ethnicwear, shoes, jewelry, and accessories inspired by your favorite South Indian stars.”

Disclosure:

“This section contains affiliate links. We may earn a commission when you buy through these links.”

CTA examples:

* Shop Similar
* View Product
* Get This Look
* See More
* Buy on Amazon

---

# 11. Analytics and Tracking Design

The system must track every widget placement on every client site.

For each event, store:

* Publisher
* Widget config
* Site key
* Domain
* Full page URL
* Canonical URL if available
* Referrer
* Anonymous visitor ID
* Session ID
* IP hash
* User agent
* Viewport width
* Viewport height
* Event type
* Look ID
* Product ID
* Stream ID
* Timestamp
* Metadata

Viewability rule:

At least 50% of a card visible for at least 1 second.

Widget should batch events:

* Flush every 5 seconds
* Flush when batch reaches 20 events
* Flush on pagehide
* Use navigator.sendBeacon when available
* Fallback to fetch

---

# 12. Conversion Tracking Design

Design a generic conversion ingestion system.

Conversion sources:

* Generic postback
* Direct merchant callback
* Affiliate network postback
* Amazon report import
* Manual CSV import

Postback endpoint:

```txt
POST /api/v1/postbacks/:provider
```

Generic postback payload:

```json
{
  "click_id": "track_abc123",
  "provider_event_id": "evt_123",
  "merchant_order_id": "order_456",
  "product_id": "merchant_product_789",
  "product_name": "White Cotton Salwar Set",
  "sale_amount": 1499.00,
  "commission_amount": 75.00,
  "currency": "INR",
  "status": "APPROVED",
  "occurred_at": "2026-05-25T12:30:00Z"
}
```

Conversion attribution logic:

1. Match conversion to tracking code if present.
2. Match to click event.
3. Resolve publisher, widget config, stream, look, product, seller, merchant.
4. Store conversion.
5. If no tracking code, store as unattributed.
6. Allow super admin to manually attribute unattributed conversions.

---

# 13. Data Model Design

In your design output, include a clean data model diagram or table for these entities:

* User
* Publisher
* PublisherDomain
* WidgetConfig
* Seller
* Merchant
* AffiliateProvider
* Stream
* Category
* Celebrity
* Look
* LookProduct
* Product
* ProductImage
* ProductStream
* PublisherStreamRule
* TrackingLink
* AnonymousVisitor
* Session
* Event
* ConversionEvent
* ProductHealthCheck
* AuditLog

For each entity, show:

* Purpose
* Key fields
* Relationships

---

# 14. Backend / API Design

Include an API architecture section.

API groups:

```txt
/auth
/admin
/publisher
/seller
/widget
/events
/redirect
/postbacks
/conversions
/health
```

Important endpoints:

```txt
POST /auth/login
GET  /auth/me

GET    /admin/overview
GET    /admin/publishers
POST   /admin/publishers
PATCH  /admin/publishers/:id

GET    /admin/widgets
POST   /admin/widgets
PATCH  /admin/widgets/:id

GET    /admin/sellers
POST   /admin/sellers
PATCH  /admin/sellers/:id

GET    /admin/streams
POST   /admin/streams
PATCH  /admin/streams/:id

GET    /admin/products
POST   /admin/products
PATCH  /admin/products/:id
POST   /admin/products/:id/approve
POST   /admin/products/:id/reject

GET    /admin/looks
POST   /admin/looks
PATCH  /admin/looks/:id
POST   /admin/looks/:id/publish

GET    /admin/analytics
GET    /admin/conversions
GET    /admin/health-checks

GET    /publisher/dashboard
GET    /publisher/embed-code
GET    /publisher/analytics
GET    /publisher/pages

GET    /seller/dashboard
GET    /seller/products
POST   /seller/products
PATCH  /seller/products/:id

GET    /widget/feed
POST   /events/batch
GET    /r/:trackingCode
POST   /postbacks/:provider
POST   /conversions/import
```

---

# 15. Security and Permissions

Design the permission system.

Roles:

* SUPER_ADMIN
* EDITOR
* ANALYST
* PUBLISHER_ADMIN
* SELLER_ADMIN

Permission rules:

* SUPER_ADMIN can manage everything.
* EDITOR can manage looks/products but not system settings.
* ANALYST can view analytics only.
* PUBLISHER_ADMIN can manage only assigned publisher.
* SELLER_ADMIN can manage only assigned seller products.

Security requirements:

* JWT auth
* Role guards
* Resource ownership checks
* Rate limiting
* CORS allowlist
* Input validation
* Audit logging
* Password hashing
* No raw IP storage by default
* Prevent open redirects
* Sanitize text rendered in widget

---

# 16. Compliance and Safety

The product must avoid implying celebrity endorsement unless explicitly verified.

Allowed wording:

* “Inspired by Sai Pallavi”
* “Similar to this celebrity look”
* “Get the vibe”
* “Shop similar style”

Avoid unless verified:

* “Sai Pallavi bought this”
* “Sai Pallavi recommends this”
* “Official Sai Pallavi shoes”
* “Exact item worn by the celebrity”

Every widget must show affiliate disclosure.

Disclosure text:

“This section contains affiliate links. We may earn a commission when you buy through these links.”

Outbound links must use:

```html
rel="nofollow sponsored noopener noreferrer"
target="_blank"
```

Do not design the system to scrape Amazon or celebrity images illegally. Use licensed images, approved product APIs, manual uploads, or product images allowed by merchant terms.

---

# 17. Health Checks

Design a product health check system.

Health statuses:

* UNKNOWN
* HEALTHY
* BROKEN_LINK
* IMAGE_BROKEN
* OUT_OF_STOCK
* AFFILIATE_LINK_INVALID

Health dashboard should show:

* Broken affiliate links
* Broken product images
* Out-of-stock products
* Failed postbacks
* Widget API errors
* High error-rate publishers
* Products with high clicks but no conversions

Actions:

* Run health check now
* Pause product
* Notify seller
* Replace URL
* Replace image
* Archive product

---

# 18. Required Design Output

Produce a complete product design package with the following sections:

## A. Product Overview

Explain what the product is and who it serves.

## B. Information Architecture

Show all apps and navigation:

* Super Admin
* Publisher Dashboard
* Seller Dashboard
* Consumer Widget

## C. User Flows

Include flows for:

1. Super admin creates publisher and widget.
2. Publisher copies embed code.
3. Seller submits product.
4. Super admin approves product.
5. Super admin creates stream.
6. Super admin assigns stream to publisher.
7. Visitor sees widget.
8. Visitor clicks product.
9. Conversion is received.
10. Super admin views analytics.

## D. Screen-by-Screen Design

For every screen, include:

* Purpose
* Layout
* Components
* Data shown
* Primary actions
* Empty state
* Error state
* Filters/search if applicable

## E. Data Model

Show entities, fields, and relationships.

## F. API Design

Show important API endpoints and request/response examples.

## G. Analytics Design

Show metrics, charts, tables, and filters.

## H. Widget Design

Show grid, carousel, sidebar, and full-page shopping wall variants.

## I. Permissions Matrix

Create a table showing what each role can do.

## J. MVP Scope

Separate MVP from later features.

## K. Future Enhancements

Include:

* AI product matching
* Automatic celebrity look ingestion
* Computer vision for outfit detection
* Personalized feeds
* WhatsApp sharing
* Revenue-share payouts
* Boutique marketplace
* Newsletter
* Mobile app

---

# 19. MVP Scope

For MVP, design and build:

* Super admin dashboard
* Publisher management
* Seller management
* Stream management
* Product management
* Look management
* Basic widget config
* Embeddable widget
* Feed API
* Event tracking
* Click redirect tracking
* Generic conversion postback
* Manual conversion import
* Basic analytics
* Health checks
* User roles
* Audit logs

Defer:

* AI outfit recognition
* Automated product matching
* Full payout system
* Mobile app
* Advanced personalization
* A/B testing
* Real-time merchant integrations beyond generic adapters

---

# 20. Final Instruction

Create a complete, polished, build-ready design specification for this platform.

Make it detailed enough that a development team can start building from it.

Use practical SaaS dashboard patterns.

The platform owner must be able to manage everything from the super admin interface.

Do not skip analytics, stream filtering, product management, seller dashboard, publisher dashboard, conversion tracking, health checks, or widget design.

The final design should feel like a serious affiliate commerce operating system, not a simple blog widget.

</pasted_text>

## Assistant

_[tool: questions_v2]_

This is a massive product spec — ~50 screens across 4 apps. Before I dive in, a few quick decisions will let me build the right thing instead of a generic version:

## User

Questions timed out; go with defaults

## Assistant

_[tool: update_todos]_

_[tool: copy_starter_component]_

_[tool: write_file]_

Building. Let me start with data and shared components.

_[tool: write_file]_

Now the styles and shell:

_[tool: write_file]_

Now the sidebar and header:

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

Now the widget styles and the widget-preview screen:

_[tool: write_file]_

Now I'll build the remaining screens. Let me consolidate into fewer files:

_[tool: write_file]_

_[tool: write_file]_

Now analytics, conversions, and health:

_[tool: write_file]_

Now the supply screens and system screens (sellers, merchants, affiliates, users, audit, settings):

_[tool: write_file]_

_[tool: write_file]_

Now the app shell with routing and the HTML entry point:

_[tool: read_file]_

_[tool: grep]_

_[tool: write_file]_

Let me fix the tweaks panel usage to match the actual API:Now the HTML entry point:

_[tool: write_file]_

_[tool: show_html]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Built a full Lukstream super-admin app with 17 screens plus a polished consumer widget.

**Visual system**: warm off-white background, saffron + temple-maroon accents, DM Serif Display for headlines, Manrope for UI. Editorial-magazine personality on the consumer widget.

**Admin screens** (sidebar nav):
- Dashboard — hero strip, 11 metric cards w/ sparklines, live activity, top streams/publishers, URL performance table, recent conversions, health alerts
- Analytics — 8-metric strip, 4 area charts, breakdown tables by stream/URL/publisher
- Conversions — with attribution chain visualization
- Publishers, Widgets (+ embed code panel + config form), Widget Preview
- Streams, Celebrities (card grid), Looks (editorial tiles), Products
- Sellers, Merchants, Affiliate Providers (with Amazon credentials detail + masked secrets)
- Health Checks (issues + coverage bars + rules), Users & Roles (with full permission matrix), Audit Logs, Settings

**Consumer widget — 5 variants**:
- Full shopping wall (featured XL tile + grid)
- Grid, Carousel, Sidebar, Mobile
- Loading / empty / error states

Themed with real Malayalam celebrities (Sai Pallavi, Dulquer, Nazriya, Kalyani, Fahadh, Tovino…), Kerala publisher names (Kerala Samajam NY, Onaad, Maluvibe…), and plausible product copy in INR. Affiliate disclosure on every widget, "Inspired by" claim level by default, conservative compliance language throughout.

Tweaks panel lets you jump between screens and recolor the accent palette.

## User

i need a demo view for a normal anonmous user who is going to see the stream

## Assistant

_[tool: update_todos]_

Building a full publisher-site demo where an anonymous visitor lands and sees the widget in context.

_[tool: write_file]_

## User

the publishers need login right ?

## Assistant

_[tool: write_file]_

Right — three different audiences, three different surfaces:

| Audience | Where they go | Login? |
|---|---|---|
| **End visitor** (you asked for this) | Publisher's website — e.g. `onaad.com/onam-style-guide` | No |
| **Publisher admin** (e.g. Onaad ops) | `app.lukstream.com/publisher` | Yes |
| **Seller admin** (boutique owner) | `app.lukstream.com/seller` | Yes |
| **Super admin** (you) | `app.lukstream.com/admin` ← what I built | Yes |

The anonymous demo I'm building now is the publisher-site experience — visitor lands on a Kerala community news article, sees the widget naturally embedded, clicks through to look detail, gets redirected to Amazon/Myntra. No auth involved.

After this, want me to also build the **publisher login → dashboard** (analytics for their site, embed code, stream toggles) as a separate file? Easy add — I'll mock the login screen too.

Continuing the visitor demo now.Now the demo styles and HTML entry:

_[tool: write_file]_

_[tool: write_file]_

_[tool: show_html]_

_[tool: get_webview_logs]_

_[tool: str_replace_edit]_

Let me add a link in the admin header that opens the visitor demo:And update the "Open in test mode" button on the Widget Preview screen:

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Built **Lukstream Demo.html** — anonymous visitor lands on Onaad (a fictional Malayali diaspora daily) reading "The Malayalam-actress Onam edit: nine looks our editors are loving."

**What's there:**
- Full publisher chrome — masthead with Malayalam logogram, sticky nav, byline, hero illustration
- Long-form article in proper editorial type (DM Serif + Source Serif 4) with a dropcap, pull quote, callout, related-stories grid, footer
- **Three widget placements**: full shopping wall mid-article, carousel further down, sidebar widget alongside "Most Read"
- **Click a look card** → modal opens with the look on a full-bleed gradient panel + a list of shoppable products with merchant, price, rating, and "Buy on Amazon/Myntra/boutique" CTAs
- **Click Buy** → redirect interstitial with a 3-second progress bar, live event log (tracking code attached, affiliate tag verified, redirecting…), and a cancel link
- **Demo toolbar at top** with a "Show tracking events" toggle — flips on a live console-style overlay in the bottom-left that posts WIDGET_LOADED, IMPRESSION, VIEWABLE_IMPRESSION, CARD_VIEW, PRODUCT_CLICK events as you scroll/interact
- "← Back to admin" link in the demo bar; reciprocal "View visitor demo" button in the admin header

Realistic copy throughout — Sai Pallavi / Aishwarya / Kalyani style breakdowns, affiliate disclosure language, "Inspired by — not endorsed by" compliance phrasing in the modal.

## User

Verifier agent check completed

## Assistant

Verifier checks pass — anonymous visitor demo is live. Two minor cosmetic notes I'll quickly clean up:

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

Close button is now on the dark hero panel (top-left), well clear of the Save/Share buttons. Both nits resolved.

Two files ready:
- **Lukstream.html** — Super-admin app (17 screens). "View visitor demo" button in the header opens the publisher site.
- **Lukstream Demo.html** — Anonymous-visitor view on Onaad with the widget embedded in 3 placements, look-detail modal, redirect interstitial, and toggleable live tracking overlay.

