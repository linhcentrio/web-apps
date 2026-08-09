# PRODUCT_SPEC.md - Vinh Fruit Commerce

## 1. Vision

Vinh Fruit Commerce is a fullstack commerce and operations platform for a fruit shop in Vinh City. It combines a customer storefront, quick-order workflows, chatbot-assisted sales, admin operations, pricing automation, inventory, delivery tracking, and integration-ready APIs for a separate sales/content agent.

The product should feel local, fast, and trustworthy: customers can browse fresh fruit prices, ask for advice, place COD or deposit orders, and follow delivery progress. Operators can update daily wholesale prices, publish products, manage orders, and let agents synchronize with Facebook Fanpage, Zalo, email, SMS, and shipping providers.

## 2. Target Users

### Customers

- Browse fruit, gift baskets, combo boxes, and promotions.
- Ask for advice through web chat, form, Fanpage, Zalo, email, or SMS.
- Place orders with COD or bank-transfer deposit.
- Track order and delivery status.
- Create accounts, save addresses, and reorder quickly.

### Shop Owner/Admin

- Manage product catalog, prices, inventory, orders, customers, promotions, and reports.
- Review daily wholesale prices and approve automatic retail price updates.
- Monitor sales channels and shipping status.
- Review agent actions through audit logs.

### Staff

- Confirm orders, prepare goods, update delivery progress, and support customers.
- Create manual orders from phone/chat conversations.
- Update inventory movements and notes.

### Automation Agent

- Publish product and promotion posts.
- Reply to customer messages and create draft/confirmed orders.
- Call shipping provider APIs.
- Send notifications and follow-ups.
- Read active products, prices, promotions, stock, and order states through secured API.

## 3. Product Scope

### Customer Storefront

- Home page with fresh products, seasonal fruit, promotions, and quick CTA.
- Product category listing.
- Product detail page.
- Search/filter by category, price, origin, promotion, stock status.
- Cart and checkout.
- Fast order form for customers who do not want to browse.
- Account registration/login.
- Customer profile, saved addresses, order history, and reorder.
- Order tracking page by login or secure order code/phone.

### Product Catalog

- Product name, SKU, slug, category, unit, origin, description, images.
- Cost price, retail price, sale price, stock quantity.
- Status: draft, active, out_of_stock, incoming, hidden.
- Unit types: kg, box, tray, combo, basket.
- Tags: seasonal, imported, local, gift, family, premium.

### Daily Wholesale Pricing

- Supplier management.
- Daily purchase price logs.
- Price rules by all products, category, supplier, or specific product.
- Suggested retail price formula:
  - cost price
  - margin percent
  - handling/packing fee
  - waste percent
  - rounding step
- Draft price update batch.
- Admin approval before publishing price changes.
- Price history and audit log.
- Alert when cost changes beyond threshold.

### Inventory

- Stock-in from supplier.
- Stock-out by order.
- Adjustment for damage, waste, manual correction.
- Low-stock alert.
- Daily stock report.
- Product availability on storefront and chatbot.

### Promotions

- Voucher code.
- Fixed amount discount.
- Percentage discount.
- Freeship.
- Bundle/combo.
- Buy X get Y.
- Campaign by channel: web, Fanpage, Zalo, agent.
- Validity window and usage limit.

### Cart and Checkout

- Cart item add/update/remove.
- Guest checkout and logged-in checkout.
- Receiver name, phone, address, delivery note, requested delivery time.
- Payment methods:
  - COD.
  - Bank transfer deposit.
  - Full bank transfer.
- Order summary: subtotal, discount, shipping fee, deposit, grand total.
- Confirmation screen and notification.

### Order Management

- Order sources: web, chatbot, Fanpage, Zalo, staff, agent.
- Status lifecycle:
  - new
  - consulting
  - pending_confirmation
  - confirmed
  - waiting_deposit
  - preparing
  - ready_to_ship
  - shipping
  - delivered
  - completed
  - cancelled
  - returned
- Staff assignment.
- Internal notes.
- Customer-visible notes.
- Order history and audit log.
- Print/packing slip in later sprint.

### Payment

- COD tracking.
- Manual bank transfer proof upload or transaction reference.
- Deposit amount on order.
- Payment status:
  - unpaid
  - pending
  - partially_paid
  - paid
  - refunded
- Future hooks for VietQR/PayOS/Momo/ZaloPay.

### Shipping and Delivery

- Internal shipper for Vinh City.
- External provider adapter: GHN/GHTK/ViettelPost/Ahamove/local provider.
- Shipping fee rules.
- Create shipment from order.
- Tracking code.
- Delivery status sync.
- Customer tracking page.
- Delivery notifications.

### CRM

- Customer profile with phone, email, Facebook ID, Zalo ID.
- Address book.
- Total spent, points, segment.
- Conversation history.
- Tags and notes.
- Follow-up reminders.

### Chatbot and Multi-Channel Messaging

Channels:

- Web chat.
- Facebook Fanpage.
- Zalo OA.
- Email.
- SMS.

Capabilities:

- Answer product questions.
- Recommend fruit by budget, occasion, number of people, and delivery time.
- Build cart from conversation.
- Create draft order.
- Confirm COD/deposit orders.
- Check order status.
- Escalate to staff.
- Save conversations to CRM.

### Agent API

The separate agent must be able to:

- Read products, stock, current prices, and promotions.
- Create/update conversations and messages.
- Create draft/confirmed orders.
- Update order status.
- Create shipments through provider adapter.
- Publish social posts or register outbound post metadata.
- Generate daily reports.

All agent requests must use bearer token auth, rate limits, and audit logs.

## 4. MVP 1 Scope

MVP 1 focuses on a usable commerce core:

- Public storefront skeleton.
- Product listing API.
- Cart data model and basic API.
- Checkout API.
- Admin product management foundation.
- Admin order management foundation.
- COD and bank-transfer deposit fields.
- Initial D1 schema and seed data.
- Agent order creation endpoint.

Out of MVP 1:

- Full Facebook/Zalo integration.
- Real payment gateway.
- Real shipping provider API.
- Advanced chatbot.
- Automatic pricing approval workflow UI.
- Full reporting dashboard.

## 5. Success Metrics

- Customer can browse products and create an order.
- Admin can view/manage products and orders.
- Order stores payment method and delivery details.
- Agent can create order through secured API.
- Database schema supports future pricing, CRM, shipping, and chatbot modules.
- App can run locally and deploy to Cloudflare Pages/Workers.

## 6. Non-Functional Requirements

- Lightweight enough for Cloudflare Workers frontend/API and optional VPS backend services.
- Clean API boundaries for Appwrite/PostgreSQL adapter later.
- Vietnamese-first UX.
- Mobile-first customer storefront.
- Audit logs for admin and agent actions.
- Secrets never committed to repo.
- Degrade gracefully when chatbot or shipping provider is unavailable.

## 7. Open Decisions

- Primary database for production: D1, Appwrite, or PostgreSQL.
- Payment provider for automatic bank verification.
- Shipping providers for Vinh City launch.
- Whether Fanpage/Zalo adapters run inside backend or separate agent service.
- Whether inventory is exact real-time stock or approximate daily stock in MVP.
