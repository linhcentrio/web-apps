# ARCHITECTURE.md - Vinh Fruit Commerce

## 1. Deployment Direction

The app is designed to support two deployment modes:

1. Cloudflare-first:
   - Cloudflare Pages/Workers hosts Hono app and static assets.
   - Cloudflare D1 stores MVP data.
   - Cloudflare R2 stores product images.
   - VPS1/VPS2 runs heavy automation agent and channel adapters.

2. VPS backend:
   - Cloudflare Pages/Workers hosts frontend or edge gateway.
   - Backend service runs on VPS1/VPS2 with Hono/Node.
   - Database can be Appwrite, PostgreSQL, or SQLite/D1-compatible adapter.
   - Agent runs near backend for private API access.

Decision for MVP and first production release: use Hono + Cloudflare D1 for the app backend because it matches the current ERP-style stack and stays lightweight. Cloudflare Pages/Workers will host the customer/admin app. VPS1 or VPS2 will host the separate automation agent and integration jobs. The repository keeps data access isolated so Appwrite/PostgreSQL can be introduced later if CRM/message volume outgrows D1.

## 2. High-Level Components

```text
Customer Web / Mobile Browser
  -> Hono Web Routes
  -> Hono API Routes
  -> Database Adapter
  -> D1/Appwrite/PostgreSQL

Admin Dashboard
  -> Admin Routes
  -> Product, Inventory, Order, CRM APIs

Automation Agent
  -> Secured Agent API
  -> Social Channel Adapters
  -> Shipping Provider Adapters
  -> Notification Adapters

External Channels
  -> Facebook Fanpage
  -> Zalo OA
  -> Email
  -> SMS
  -> Shipping Providers
```

## 3. Repo Structure

```text
vinh-fruit-commerce/
  src/
    index.tsx              Hono app entry
    types.ts               Cloudflare binding types
    routes/
      api.ts               Public and agent API routes
      admin.ts             Admin page routes
    ui/
      layout.ts            Minimal server-rendered layout
  public/
    static/styles.css      Customer/admin shell styles
  migrations/
    0001_initial_schema.sql
  seeds/
    seed.sql
  PRODUCT_SPEC.md
  ARCHITECTURE.md
  SPRINT_MVP1.md
  package.json
  vite.config.ts
  wrangler.jsonc
```

## 4. Runtime Boundaries

### Hono Web App

Responsibilities:

- Render public pages.
- Serve admin shell.
- Expose JSON APIs.
- Validate requests.
- Call data/service layer.
- Return customer-safe responses.

### Data Layer

MVP can use direct D1 queries. Before business logic grows, introduce repositories:

```text
src/domain/
  models.ts
  product-service.ts
  order-service.ts
  pricing-service.ts
  inventory-service.ts
  customer-service.ts
src/db/
  d1.ts
  appwrite.ts
  repositories.ts
```

### Agent Service

The separate agent should not directly write the database. It should call `/api/agent/*` endpoints so the backend can:

- Validate permissions.
- Enforce business rules.
- Write audit logs.
- Normalize channel-specific payloads.

### Channel Adapters

Adapters can be in the agent process or a backend worker:

- Facebook adapter.
- Zalo adapter.
- Email adapter.
- SMS adapter.
- Web chat adapter.

They should normalize messages into `conversations` and `messages`.

## 5. API Design

### Public APIs

```text
GET    /api/health
GET    /api/products
GET    /api/products/:slug
POST   /api/cart
PATCH  /api/cart/:id
POST   /api/orders
GET    /api/orders/track?code=&phone=
POST   /api/contact-requests
POST   /api/chat/messages
```

### Customer APIs

```text
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/me
PATCH  /api/me
GET    /api/me/orders
GET    /api/me/addresses
POST   /api/me/addresses
```

### Admin APIs

```text
GET    /api/admin/products
POST   /api/admin/products
PATCH  /api/admin/products/:id
GET    /api/admin/orders
PATCH  /api/admin/orders/:id/status
GET    /api/admin/customers
GET    /api/admin/inventory
POST   /api/admin/inventory/movements
GET    /api/admin/purchase-prices
POST   /api/admin/purchase-prices
POST   /api/admin/pricing/suggest
POST   /api/admin/pricing/apply
GET    /api/admin/promotions
POST   /api/admin/promotions
```

### Agent APIs

```text
GET    /api/agent/products/today-prices
GET    /api/agent/promotions/active
POST   /api/agent/orders
PATCH  /api/agent/orders/:id/status
POST   /api/agent/shipments
GET    /api/agent/shipments/:id/tracking
POST   /api/agent/conversations
POST   /api/agent/messages
POST   /api/agent/social/posts
POST   /api/agent/reports/daily
```

## 6. Authentication and Authorization

### Roles

- `customer`: customer account.
- `staff`: order and customer support.
- `admin`: full admin access.
- `agent`: API-only automation identity.

### MVP Auth

- Public order creation can be guest-based.
- Admin auth can be simple protected session or Cloudflare Access during early development.
- Agent auth uses `Authorization: Bearer <AGENT_API_TOKEN>`.

### Later Auth

- Email/password with hashed passwords.
- Phone OTP.
- Zalo/Facebook customer identity linking.
- RBAC permission matrix.

## 7. Database Schema

The initial schema is implemented in `migrations/0001_initial_schema.sql`.

### Core Tables

- `users`: login users and staff/admin accounts.
- `customers`: CRM profile independent from login.
- `customer_addresses`: saved and delivery addresses.
- `product_categories`: catalog categories.
- `products`: sellable products and combos.
- `suppliers`: wholesale sources.
- `purchase_price_logs`: daily wholesale price history.
- `price_rules`: automatic retail price formulas.
- `inventory_movements`: stock in/out/adjustment ledger.
- `promotions`: discount campaigns and codes.
- `orders`: order header.
- `order_items`: order lines.
- `payments`: COD/deposit/full transfer records.
- `shipping_providers`: internal/external shipping adapters.
- `shipments`: delivery/tracking records.
- `conversations`: channel conversations.
- `messages`: normalized message history.
- `audit_logs`: admin/agent/user action history.

### Order Status

```text
new -> consulting -> pending_confirmation -> confirmed
confirmed -> waiting_deposit -> preparing -> ready_to_ship -> shipping -> delivered -> completed
new/confirmed/preparing -> cancelled
shipping/delivered -> returned
```

### Payment Status

```text
unpaid -> pending -> partially_paid -> paid
paid -> refunded
```

### Inventory Movement Types

```text
stock_in
order_reserved
order_fulfilled
order_cancelled_release
waste
manual_adjustment
return_in
```

## 8. Pricing Automation

Price suggestion formula:

```text
base = cost_price * (1 + waste_percent / 100)
price = base * (1 + margin_percent / 100) + handling_fee
retail_price = round_up(price, rounding_step)
```

Workflow:

```text
supplier price entered
-> purchase_price_logs row created
-> pricing-service calculates suggestions
-> admin reviews batch
-> products.retail_price updated
-> audit_logs records before/after
-> agent can publish updated price posts
```

## 9. Shipping Integration

Use adapter interface:

```ts
type CreateShipmentInput = {
  orderId: string
  receiverName: string
  receiverPhone: string
  address: string
  items: Array<{ name: string; quantity: number; value: number }>
  codAmount: number
}
```

Adapters:

- `internal-vinh`: manual/internal shipper.
- `ghn`: future GHN API.
- `ghtk`: future GHTK API.
- `viettelpost`: future ViettelPost API.
- `ahamove`: future same-day delivery API.

## 10. Channel and Chatbot Architecture

Normalize all inbound messages:

```text
channel event
-> adapter verifies signature
-> find/create customer
-> find/create conversation
-> store message
-> chatbot/agent decides response or handoff
-> response sent through adapter
-> order API called if customer confirms
```

Channel identifiers should be stored in `customers.facebook_id`, `customers.zalo_id`, or a future `customer_identities` table when multiple identities per customer become necessary.

## 11. Observability

MVP:

- `/api/health` endpoint.
- `audit_logs` for critical actions.
- Structured JSON responses.

Later:

- Error tracking.
- Request logs.
- Agent action dashboard.
- Shipping webhook logs.
- Channel delivery logs.

## 12. VPS Sizing Notes

For VPS 1 CPU / 1GB RAM:

- Use Cloudflare Pages/Workers for web/API whenever possible.
- Keep VPS for agent or small backend only.
- Add 2-4GB swap.
- Avoid browser automation on the small VPS.
- Keep concurrency at 1.
- Offload heavy channel/agent tasks to VPS1/VPS2.

For VPS1/VPS2:

- Run automation agent, provider adapters, shipping sync, scheduled price import, and notification jobs.
- Keep the customer-facing app stateless and edge-hosted when possible.
