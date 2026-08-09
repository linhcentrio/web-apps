# SPRINT_MVP1.md - Commerce Core

## Sprint Goal

Build the first usable commerce core for Vinh Fruit Commerce: customers can browse products, add to cart, checkout with COD or bank-transfer deposit, and admins can manage products and orders. The sprint must also provide a secured agent endpoint for creating orders from chatbot/social workflows.

## Duration

Recommended: 7-10 working days.

## In Scope

1. Product catalog foundation.
2. Cart and checkout foundation.
3. Order creation and status management.
4. COD and bank-transfer deposit data flow.
5. Admin product and order pages/APIs.
6. Initial D1 schema and seed data.
7. Agent order creation API.
8. Basic mobile-first UI shell.

## Out of Scope

- Facebook/Zalo live integration.
- Real payment gateway/webhook.
- Real shipping provider integration.
- Advanced chatbot reasoning.
- Full auth/OTP.
- Advanced reports.
- Automatic pricing approval UI.

## Deliverables

### 1. Product Listing

Public UI:

- `/products`
- Product cards with image, name, unit, retail price, sale price, stock status.
- Category filter.
- Basic search by name.

APIs:

```text
GET /api/products
GET /api/products/:slug
```

Acceptance criteria:

- Seed products render on product page.
- API returns active products only by default.
- Product response includes category, price, unit, stock status, image URL.

### 2. Cart

Public UI:

- Add product to cart.
- Update quantity.
- Remove item.
- Cart summary.

Storage:

- MVP can use browser localStorage for anonymous cart.
- Server validates current product price during checkout.

APIs:

```text
POST /api/cart/quote
```

Acceptance criteria:

- Customer can add at least one product to cart.
- Cart quote recalculates totals from server-side product price.
- Invalid/out-of-stock products return clear errors.

### 3. Checkout

Public UI:

- `/checkout`
- Receiver name.
- Receiver phone.
- Shipping address.
- Delivery note/time.
- Payment method: COD or bank transfer deposit.
- Deposit amount when transfer selected.

APIs:

```text
POST /api/orders
GET  /api/orders/track?code=&phone=
```

Acceptance criteria:

- Guest customer can create order.
- Order code generated.
- Order includes order items, totals, receiver info, payment method, payment status.
- Tracking endpoint returns customer-safe order summary.

### 4. Admin Product Management

Admin UI:

- `/admin/products`
- Product list.
- Create/edit product form.
- Toggle active/hidden/out of stock.

APIs:

```text
GET   /api/admin/products
POST  /api/admin/products
PATCH /api/admin/products/:id
```

Acceptance criteria:

- Admin can create product.
- Admin can edit price, stock, status.
- Product changes create audit log.

### 5. Admin Order Management

Admin UI:

- `/admin/orders`
- Order list by status.
- Order detail.
- Update status.
- Internal note.

APIs:

```text
GET   /api/admin/orders
GET   /api/admin/orders/:id
PATCH /api/admin/orders/:id/status
PATCH /api/admin/orders/:id
```

Acceptance criteria:

- Admin can see orders created from checkout.
- Admin can update status from `new` to `confirmed`, `preparing`, `shipping`, `delivered`, `cancelled`.
- Status changes create audit log.

### 6. COD and Bank Transfer Deposit

Data requirements:

- `orders.payment_method`: `cod`, `bank_deposit`, `bank_full`.
- `orders.deposit_amount`.
- `orders.payment_status`: `unpaid`, `pending`, `partially_paid`, `paid`.
- `payments` row for deposit/full transfer when submitted.

Acceptance criteria:

- COD order creates `payment_status=unpaid`.
- Bank deposit order creates `payment_status=pending` or `partially_paid` depending on proof/manual flow.
- Admin can mark payment as paid in later extension; MVP stores enough data.

### 7. Agent Order API

Endpoint:

```text
POST /api/agent/orders
Authorization: Bearer <AGENT_API_TOKEN>
```

Payload draft:

```json
{
  "channel": "facebook",
  "customer": {
    "fullName": "Nguyen Van A",
    "phone": "09xxxxxxxx",
    "facebookId": "fb_123"
  },
  "items": [
    { "productId": "prod-tao-fuji", "quantity": 2 }
  ],
  "receiver": {
    "name": "Nguyen Van A",
    "phone": "09xxxxxxxx",
    "address": "TP Vinh, Nghe An"
  },
  "paymentMethod": "cod",
  "note": "Giao sau 17h"
}
```

Acceptance criteria:

- Missing/invalid token returns 401.
- Valid token creates order with `channel=agent/facebook/zalo/webchat`.
- Agent order creates customer/conversation link when provided.
- Agent action creates audit log.

## Technical Tasks

### Foundation

- Introduce domain models in `src/domain/models.ts`.
- Add ID and order code helpers.
- Add D1 query helper.
- Add repository/service layer for products and orders.
- Add JSON validation helpers without heavy dependency for MVP.

### Product

- Implement product repository.
- Implement product list/detail API.
- Implement admin create/update API.
- Render `/products` from API or server-side data.

### Cart/Checkout

- Implement quote endpoint.
- Implement checkout page and client script.
- Implement order creation service.
- Implement tracking endpoint.

### Admin

- Add admin product page.
- Add admin order page.
- Add simple admin forms.
- Add status update API.

### Agent

- Add agent auth middleware.
- Implement `POST /api/agent/orders` through same order service.
- Add audit logs.

### Verification

- `npm run typecheck`
- `npm run build`
- Local D1 migrate/seed.
- Smoke checks:
  - `GET /api/health`
  - `GET /api/products`
  - `POST /api/cart/quote`
  - `POST /api/orders`
  - `POST /api/agent/orders` with and without token

## Suggested File Additions

```text
src/domain/models.ts
src/domain/product-service.ts
src/domain/order-service.ts
src/domain/pricing-service.ts
src/db/d1.ts
src/lib/id.ts
src/lib/money.ts
src/lib/validation.ts
src/routes/products.ts
src/routes/checkout.ts
src/routes/admin-products.ts
src/routes/admin-orders.ts
src/routes/api/products.ts
src/routes/api/orders.ts
src/routes/api/agent.ts
public/static/app.js
```

## Risks

- D1 is good for MVP but may need PostgreSQL/Appwrite when CRM and messaging volume grows.
- Fanpage/Zalo APIs can impose permission/review constraints; keep adapters isolated.
- Inventory exactness can become complex with fresh goods and waste; MVP should start with simple movement ledger.
- Bank transfer verification needs a provider; MVP remains manual/pending.

## MVP 1 Definition of Done

- Repo builds successfully.
- Database migration and seed run locally.
- Public pages are mobile-friendly.
- Customer can create an order.
- Admin can view/update orders and products.
- COD/deposit data is persisted.
- Agent can create an order through a secured endpoint.
- Documentation matches implemented architecture.
