# Vinh Fruit Commerce

Fullstack webapp cho shop hoa qua tại TP Vinh: storefront, customer ordering, admin ERP-lite, CRM/chatbot, shipment/payment foundation và agent-ready APIs.

## Current Status

- Production app: `https://vinh-fruit-commerce.pages.dev`
- Latest immutable deployment tested: `https://e68eaa6b.vinh-fruit-commerce.pages.dev`
- Cloudflare D1 database: `vinh-fruit-commerce-db`
- Main agent node decision: Hermes on VPS2 is primary; VPS1 OpenClaw is auxiliary/bridge only.
- Current maturity:
  - MVP technical production: high confidence.
  - Internal business operations: usable.
  - Full public business production: still needs domain, real assets, real payment/delivery providers and Access policy.

## Stack

- Hono + TypeScript
- Vite
- Cloudflare Pages/Workers
- Cloudflare D1 for MVP database
- Cloudflare Access supported by app headers, but policy still needs to be configured in Cloudflare
- Future storage target: Cloudflare R2 or external image URLs for product/payment proof assets

## Implemented Features

### Public Storefront

- Homepage: `/`
- Product listing/search: `/products`
- Product detail: `/products/:slug`
- Multi-item cart using `localStorage`: `/cart`
- Checkout/order creation: `/checkout`
- Order success page: `/order-success?code=...`
- Order tracking by code + phone: `/track`
- Contact/tuvan form: `/contact`
- Policy page: `/policy`
- SEO basics: `/robots.txt`, `/sitemap.xml`
- Floating webchat widget sending messages to conversation API

### Customer Order Flow

- Customer can find products, add multiple items to cart, quote cart total and checkout.
- Supports payment methods: `cod`, `bank_deposit`, `bank_full`.
- Supports `paymentProofUrl` as a URL field for transfer proof.
- Customer can submit/update payment proof via API.
- Tracking response includes order items, payments and shipments.

### Admin UI

- Token login/logout:
  - `/admin/login`
  - `/admin/logout`
- Dashboard:
  - `/admin`
  - metrics for today orders, today revenue, pending orders, new contacts and low stock
- Product management:
  - `/admin/products`
  - create product
  - edit product
  - hide product instead of hard delete
- Orders:
  - `/admin/orders`
  - `/admin/orders/:id`
  - update order status
  - view order items, payment records, proof URL, shipments
- Inventory:
  - `/admin/inventory`
  - stock movements: stock in, waste, manual adjustment, return
- Pricing:
  - `/admin/pricing`
  - suggest retail price from active rule
  - apply cost/retail price
- Promotions:
  - `/admin/promotions`
  - create/list promotions
- Shipments:
  - `/admin/shipments`
  - create shipment/tracking entry for orders
- CRM/contact:
  - `/admin/contacts`
  - update contact request status: `contacted`, `converted`, `lost`
- Inbox/conversations:
  - `/admin/conversations`
  - list conversations
  - open message history
  - admin reply to conversation

### Admin/Agent APIs

Public/customer APIs:

- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:slug`
- `GET /api/promotions/active`
- `POST /api/cart/quote`
- `POST /api/orders`
- `GET /api/orders/track?code=&phone=`
- `POST /api/orders/:code/payment-proof`
- `POST /api/contact-requests`
- `POST /api/chat/messages`

Admin APIs:

- `GET /api/admin/dashboard`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `PATCH /api/admin/products/:id`
- `DELETE /api/admin/products/:id` hides product
- `GET /api/admin/orders`
- `GET /api/admin/orders/:id`
- `PATCH /api/admin/orders/:id/status`
- `PATCH /api/admin/orders/:id/payment`
- `GET /api/admin/inventory`
- `POST /api/admin/inventory/movements`
- `GET /api/admin/purchase-prices`
- `POST /api/admin/purchase-prices`
- `POST /api/admin/pricing/suggest`
- `POST /api/admin/pricing/apply`
- `GET /api/admin/promotions`
- `POST /api/admin/promotions`
- `GET /api/admin/shipments`
- `POST /api/admin/shipments`
- `GET /api/admin/contact-requests`
- `PATCH /api/admin/contact-requests/:id/status`
- `GET /api/admin/conversations`
- `GET /api/admin/conversations/:id/messages`
- `POST /api/admin/conversations/:id/reply`

Agent APIs:

- `POST /api/agent/orders`
- `GET /api/agent/products/today-prices`
- `GET /api/agent/promotions/active`
- `POST /api/agent/messages`
- `POST /api/agent/social/posts`

### Security/Ops Implemented

- Admin protected by Cloudflare Access header or `ADMIN_TOKEN`.
- Agent APIs protected by `AGENT_API_TOKEN`.
- Admin token login sets `HttpOnly; Secure; SameSite=Lax` cookie.
- Security headers:
  - `x-content-type-options: nosniff`
  - `x-frame-options: DENY`
  - `referrer-policy: strict-origin-when-cross-origin`
  - `permissions-policy: camera=(), microphone=(), geolocation=()`
- Production smoke test script exists.
- Production E2E test script exists.
- D1 backup export script exists.
- Operational runbook exists: `RUNBOOK.md`.

## Database/Migrations

Implemented migrations:

- `migrations/0001_initial_schema.sql`
  - users
  - customers
  - addresses
  - categories
  - products
  - suppliers
  - purchase_price_logs
  - price_rules
  - inventory_movements
  - promotions
  - orders
  - order_items
  - payments
  - shipping_providers
  - shipments
  - conversations
  - messages
  - audit_logs
- `migrations/0002_ops_modules.sql`
  - contact_requests
  - price_update_batches
  - price_update_items
  - social_posts
  - indexes for orders/products/contacts/inventory

Seed data:

- `seeds/seed.sql`
- Includes sample categories/products, price rule and shipping provider.

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run verify
npm run smoke:prod
npm run e2e:prod
npm run backup:d1
npm run db:migrate:local
npm run db:migrate:prod
npm run db:seed:local
npm run db:reset
```

Production deploy:

```bash
set -a && . /home/ubuntu/.openclaw/workspace/.env.secrets && set +a
npm run build
npx wrangler pages deploy dist --project-name vinh-fruit-commerce --branch main --commit-dirty=true
```

Production smoke/E2E:

```bash
set -a && . /home/ubuntu/.openclaw/workspace/secrets/vinh-fruit-commerce.env && set +a
npm run smoke:prod
npm run e2e:prod
```

Do not print token values. Treat all env values as `[REDACTED]`.

## Test Results

### Build/Typecheck

Last verified:

- `npm run verify`: PASS
- TypeScript: PASS
- Vite production build: PASS

### Production Smoke Test

Command:

```bash
set -a && . /home/ubuntu/.openclaw/workspace/secrets/vinh-fruit-commerce.env && set +a
npm run smoke:prod
```

Last result: PASS

Covered by smoke test:

- health check
- products list
- cart quote
- chat message create
- customer order create
- order tracking with payments
- payment proof update
- admin dashboard
- admin payment confirmation
- admin shipment create
- admin conversations list
- admin reply conversation
- agent today prices

Example last smoke output:

```json
{"ok":true,"base":"https://vinh-fruit-commerce.pages.dev","products":3,"quoteTotal":65000,"order":"VF260503WK0B"}
```

### Production E2E Test

Command:

```bash
set -a && . /home/ubuntu/.openclaw/workspace/secrets/vinh-fruit-commerce.env && set +a
npm run e2e:prod
```

Last result: PASS

E2E scenario coverage:

- Admin creates a product.
- Admin updates product price/stock.
- Customer finds product and gets cart quote.
- Customer checks out order with payment proof.
- Customer tracks order timeline.
- Admin confirms order and payment.
- Admin creates shipment for customer order.
- Agent ingests consultation message.
- Admin/agent replies consultation.
- Agent closes consultation into order.
- Agent drafts social post for product.
- Admin hides E2E product after test.

Last E2E production result:

- Customer order: `VF26050397X5`
- Agent order: `VF26050384Z3`
- E2E product ID: `prod_e0b1343879584d0a9e`
- Steps: 12/12 PASS

## What Is Not Done Yet

These items need external input, provider accounts, real business data or product assets before they can be considered 100% final production:

1. Custom domain
   - Need domain name and DNS/Cloudflare zone access.
2. Cloudflare Access policy
   - App supports Access header, but actual Cloudflare policy for `/admin/*` still needs approved admin emails and dashboard/API setup.
3. Product images and asset storage
   - Need real product images.
   - Need decision: Cloudflare R2 upload flow or external image URLs.
4. Payment provider/bank details
   - Need real bank account/QR details.
   - Optional webhook integration requires provider/API credentials.
5. Delivery provider integration
   - Internal shipment flow exists.
   - GHN/GHTK/Ahamove integration needs provider choice and API credentials.
6. Hermes scheduled agent workflows
   - Agent APIs exist.
   - Need delivery/reporting channel decision for scheduled reports, e.g. Telegram, Discord, Zalo or email.
7. Advanced production hardening
   - CSRF tokens for admin forms.
   - Durable rate limiting/spam protection, ideally Cloudflare WAF/Turnstile/Rate Limiting.
   - CI pipeline and uptime monitor.
8. Real business content
   - Real products, prices, stock levels, policies, hotline, address, logo and brand assets.

## Documentation

- `PRODUCT_SPEC.md` - product requirements and roadmap
- `ARCHITECTURE.md` - architecture and database/module decisions
- `SPRINT_MVP1.md` - MVP sprint scope
- `RUNBOOK.md` - production operations, deploy, rollback, backup
- `E2E_TEST_CASES.md` - E2E scenarios and expected results

## Notes

- This project is developed on VPS2 in `/home/ubuntu/.openclaw/workspace/projects/vinh-fruit-commerce`.
- VPS2/Hermes is the main automation node.
- VPS1/OpenClaw is available as an auxiliary bridge only.
- Do not commit or expose secrets from `/home/ubuntu/.openclaw/workspace/secrets/` or `.env.secrets`.
