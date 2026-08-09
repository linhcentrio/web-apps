# Implementation Plan: Vinh Fruit Redesign

## Overview

Tái thiết kế toàn bộ nền tảng Vinh Fruit Commerce từ Hono sang Astro + `@astrojs/cloudflare`. Triển khai theo thứ tự dependency: scaffold → tokens/layout → migration → lib modules → domain services → API routes → components → pages → islands → tests → seed data.

## Tasks

- [x] 1. Scaffold dự án Astro + Cloudflare
  - [x] 1.1 Cấu hình `astro.config.mjs` với adapter `@astrojs/cloudflare`, output `server`
    - Tạo file `astro.config.mjs` với import `@astrojs/cloudflare`
    - Cấu hình output: 'server', adapter: cloudflare()
    - _Requirements: 1.1, 1.6_
  - [x] 1.2 Cập nhật `package.json` với dependencies Astro 5.x, Zod, Vitest
    - Thêm dependencies: astro, @astrojs/cloudflare, zod
    - Thêm devDependencies: vitest, @cloudflare/vitest-pool-workers, fast-check, wrangler
    - Cấu hình scripts: dev, build, preview, test, test:unit, test:int
    - _Requirements: 1.1, 14.7_
  - [x] 1.3 Cập nhật `wrangler.jsonc` cho Astro Cloudflare adapter
    - Cấu hình D1 binding `DB`, KV binding `RATE_LIMIT_KV`
    - Cấu hình compatibility_date, pages_build_output_dir
    - _Requirements: 1.6_
  - [x] 1.4 Cập nhật `tsconfig.json` cho Astro + Cloudflare Workers types
    - Thêm types cho `@cloudflare/workers-types`, `astro/client`
    - Cấu hình paths, strict mode
    - _Requirements: 1.1_
  - [x] 1.5 Tạo cấu trúc thư mục `src/pages/`, `src/components/`, `src/layouts/`, `src/islands/`, `src/lib/`, `src/domain/`, `src/styles/`, `tests/`
    - Tạo tất cả thư mục theo cấu trúc trong design document
    - _Requirements: 1.1_

- [ ] 2. Design system tokens + base layout + font setup
  - [x] 2.1 Tạo `src/styles/tokens.css` với toàn bộ CSS custom properties
    - Khai báo palette (leaf green, orange earth, cream, neutral, semantic)
    - Khai báo typography tokens (font-family, font-size, line-height, font-weight)
    - Khai báo spacing, radius, shadow tokens
    - _Requirements: 2.1, 2.6_
  - [x] 2.2 Self-host fonts Be Vietnam Pro + Inter trong `public/fonts/`
    - Download và đặt font files (woff2) vào `public/fonts/`
    - Tạo `@font-face` declarations trong tokens.css
    - _Requirements: 2.2_
  - [-] 2.3 Tạo `src/layouts/BaseLayout.astro` — HTML shell, meta, font preload, tokens import
    - Import tokens.css, khai báo `<html lang="vi">`
    - Thêm preload cho font files, viewport meta cho mobile-first
    - Slot cho content
    - _Requirements: 2.3, 2.4_
  - [~] 2.4 Tạo `src/layouts/StorefrontLayout.astro` — extends BaseLayout, header/footer storefront
    - Kế thừa BaseLayout, thêm navigation header và footer
    - Responsive layout mobile-first (breakpoints 640/768/1024px)
    - _Requirements: 2.3, 3.1_
  - [~] 2.5 Tạo `src/layouts/AdminLayout.astro` — extends BaseLayout, sidebar, CSRF token mint, CSP header
    - Kế thừa BaseLayout, thêm admin sidebar navigation
    - Mint CSRF token vào cookie + hidden field
    - Set Content-Security-Policy header `default-src 'self'`
    - Density cao hơn cho bảng biểu
    - _Requirements: 2.7, 6.4, 6.6_

- [x] 3. Migration `0003_redesign.sql`
  - [x] 3.1 Tạo file `migrations/0003_redesign.sql`
    - Unique index `idx_customers_phone_unique` trên `customers.phone`
    - ALTER TABLE `price_rules` thêm `product_id`, `category_id`
    - Tạo lại bảng `payments` cho phép `order_id` NULL (orphan payments)
    - Thêm cột `provider`, `provider_ref`, `signature_verified_at` cho payments
    - Thêm cột `orders.reserved_at`
    - Index cho `payments.transaction_ref`, `payments.status`, `payments.order_id`
    - _Requirements: 5.7, 10.6, 12.1_

- [ ] 4. Core lib modules
  - [-] 4.1 Tạo `src/lib/db.ts` — D1 helper (all, first, batch, run)
    - Export helper functions wrapping D1 prepared statements
    - Type-safe query helpers
    - _Requirements: 1.2, 1.4_
  - [-] 4.2 Tạo `src/lib/id.ts` — ID generator + order code generator
    - Hàm `createId(prefix)` sinh ID dạng `{prefix}_{nanoid}`
    - Hàm `generateOrderCode()` sinh mã đơn ngắn gọn
    - _Requirements: 13.2_
  - [-] 4.3 Tạo `src/lib/money.ts` — Money utilities (format VND, parse)
    - Format số tiền sang chuỗi VND (ví dụ: "150.000đ")
    - Parse chuỗi tiền về number
    - _Requirements: 4.7_
  - [-] 4.4 Tạo `src/lib/phone.ts` — Phone normalization
    - Hàm `normalizePhone(raw)`: loại bỏ khoảng trắng, ký tự phi số (giữ `+` đầu)
    - Idempotent: gọi 2 lần cho cùng kết quả
    - _Requirements: 10.1_
  - [-] 4.5 Tạo `src/lib/audit.ts` — Audit logger helper
    - Hàm `auditLog(db, entry)` insert vào `audit_logs`
    - Sanitize sensitive fields (`password_hash`, `token`, `csrf_token`, `secret`) → `[REDACTED]`
    - Tự sinh `id` và `created_at`
    - _Requirements: 13.1, 13.2, 13.4_
  - [-] 4.6 Tạo `src/lib/csrf.ts` — Double-submit cookie CSRF
    - Hàm `generateCsrfToken()` sinh token 64 hex chars
    - Hàm `validateCsrf(request)` so khớp cookie vs header/body
    - _Requirements: 6.4, 6.5_
  - [-] 4.7 Tạo `src/lib/rate-limit.ts` — KV-based rate limiter
    - Interface `RateLimitConfig`, `RateLimitResult`
    - Hàm `checkRateLimit(kv, key, config)` dùng Cloudflare KV sliding window
    - Config mặc định: public:contact/chat = 10/min, agent = 60/min
    - _Requirements: 9.3, 9.4, 9.5, 7.6_
  - [-] 4.8 Tạo `src/lib/auth.ts` — Auth guard (admin session, agent bearer, fail-closed)
    - Hàm `guardAdmin(request, env)`: kiểm tra session cookie, fail-closed khi ADMIN_TOKEN rỗng
    - Hàm `guardAgent(request, env)`: kiểm tra Bearer token, fail-closed khi AGENT_API_TOKEN rỗng
    - CORS allowlist check cho Admin_API và Agent_API
    - Cookie phiên admin: HttpOnly, Secure, SameSite=Lax
    - _Requirements: 7.1, 7.2, 7.3, 8.1, 8.3, 8.4, 8.5, 8.6_
  - [-] 4.9 Tạo `src/lib/validation.ts` — Zod schemas registry
    - Schema `createOrderSchema`, `updateStatusSchema`, `contactRequestSchema`, `agentCreateOrderSchema`
    - Custom refinement `safeString` reject ASCII control chars (< 0x20 trừ `\n`, `\t`)
    - Helper `validate(schema, data)` trả `{ ok, data }` hoặc `{ ok: false, error, details }`
    - _Requirements: 9.1, 9.2, 9.6_
  - [-] 4.10 Tạo `src/lib/sanitize.ts` — HTML sanitizer (allowlist tags)
    - Sanitize HTML input với allowlist thẻ tối thiểu (p, b, i, ul, ol, li, a)
    - Dùng cho mô tả sản phẩm có Markdown/rich text
    - _Requirements: 6.3_

- [~] 5. Checkpoint — Scaffold & lib modules
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Domain services
  - [~] 6.1 Tạo `src/domain/order-status.ts` — Status enum + transition table
    - Export `ORDER_STATUSES` const array (12 giá trị)
    - Export `TRANSITIONS` record mapping mỗi status → allowed next statuses
    - Hàm `canTransition(from, to)`, `isTerminal(status)`, `isBeforeDelivered(status)`
    - _Requirements: 11.1, 11.3_
  - [~] 6.2 Tạo `src/domain/customer-service.ts` — Dedupe theo phone/facebook/zalo
    - Hàm `findOrCreateCustomer(db, input)`: tìm theo phone_normalized → facebook_id → zalo_id
    - Merge trường rỗng nếu tìm thấy, tạo mới nếu không
    - Dùng `normalizePhone` từ lib/phone
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_
  - [~] 6.3 Tạo `src/domain/product-service.ts` — Sản phẩm, danh mục, tồn kho
    - Hàm `listProducts(db, { page, pageSize })`: chỉ `status = 'active'`, phân trang (default 20, max 60)
    - Hàm `getProductBySlug(db, slug)`: trả product hoặc null
    - Hàm `updateStock(db, productId, delta)`: cập nhật stock_qty
    - _Requirements: 3.2, 3.3, 3.4_
  - [~] 6.4 Tạo `src/domain/pricing-service.ts` — Pricing rule selection + calculation
    - Hàm `selectRule(rules, productId, categoryId)`: ưu tiên product > category > all
    - Hàm `calculateRetailPrice(costPrice, rule)`: công thức base → price → ceil rounding
    - Default rule: margin 30%, handling 0, waste 0%, rounding 1000
    - _Requirements: 12.1, 12.2, 12.3_
  - [~] 6.5 Tạo `src/domain/order-service.ts` — Quote cart, create order, cancel/deliver
    - Hàm `quoteCart(db, items)`: kiểm tra stock + status, tính subtotal/shippingFee/grandTotal
    - Shipping fee: 20.000đ khi subtotal < 300.000đ, 0đ khi >= 300.000đ
    - Hàm `createOrder(db, input)`: atomic batch (insert order + items + stock update + movements + payment + audit)
    - Kiểm tra `meta.changes === 0` cho stock update → throw `stock_not_enough`
    - Hàm `cancelOrder(db, orderId)`: release stock + ghi movement `order_cancelled_release`
    - Hàm `deliverOrder(db, orderId)`: ghi movement `order_fulfilled` không thay đổi stock
    - Hàm `updateOrderStatus(db, orderId, newStatus, actor)`: validate transition + audit log
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 11.3, 11.4, 11.5_
  - [~] 6.6 Tạo `src/domain/payment-service.ts` — COD, VietQR, webhook reconcile
    - Hàm `generateMemo(orderCode)`: format `VF{order_code}`
    - Hàm `buildVietQRPayload(orderCode, amount, env)`: sinh payload đầy đủ
    - Hàm `reconcileWebhook(db, event)`: match memo → update payment/order status hoặc ghi orphan
    - Interface `PaymentProvider` + adapter factory theo `VIETQR_PROVIDER` env
    - _Requirements: 5.1, 5.2, 5.3, 5.6, 5.7, 5.9, 5.10_
  - [~] 6.7 Tạo `src/lib/payments/payos-adapter.ts` và `src/lib/payments/sepay-adapter.ts`
    - Implement `PaymentProvider` interface cho mỗi provider
    - `verifyWebhook(payload, secret)`: xác thực chữ ký
    - `parsePayment(payload)`: parse thành `WebhookEvent` chuẩn
    - _Requirements: 5.5, 5.10_
  - [x] 6.8 Tạo `src/domain/models.ts` — TypeScript interfaces/types cho domain
    - Interfaces: Order, OrderItem, Product, Customer, Payment, PriceRule, InventoryMovement, AuditLog
    - Type aliases: OrderStatus, PaymentStatus, InventoryMovementType, PaymentMethod
    - _Requirements: 1.2_

- [ ] 7. Public API routes
  - [~] 7.1 Tạo `src/pages/api/health.ts` — GET /api/health
    - Kiểm tra D1 binding accessible (SELECT 1)
    - Trả 200 `{ status: "ok" }` hoặc 503 nếu DB unavailable
    - _Requirements: 1.4, 1.5_
  - [~] 7.2 Tạo `src/pages/api/products.ts` — GET /api/products (phân trang)
    - Query products WHERE status='active', phân trang default 20, max 60
    - Trả danh sách products với pagination metadata
    - _Requirements: 3.2_
  - [~] 7.3 Tạo `src/pages/api/products/[slug].ts` — GET /api/products/:slug
    - Trả chi tiết sản phẩm hoặc 404 nếu không tồn tại/inactive
    - _Requirements: 3.3, 3.4_
  - [~] 7.4 Tạo `src/pages/api/cart/quote.ts` — POST /api/cart/quote
    - Validate input, gọi `quoteCart`, trả subtotal/shippingFee/grandTotal
    - Trả lỗi `stock_not_enough` nếu thiếu tồn kho
    - _Requirements: 4.1_
  - [~] 7.5 Tạo `src/pages/api/orders.ts` — POST /api/orders
    - Validate `createOrderSchema`, gọi `createOrder`
    - Trả 201 với `orderCode` + `paymentInfo` (VietQR payload nếu bank)
    - _Requirements: 3.5, 4.2, 4.3, 5.2_
  - [~] 7.6 Tạo `src/pages/api/orders/track.ts` — GET /api/orders/track
    - Query params: `code`, `phone`
    - Trả order details hoặc 404 không tiết lộ thông tin
    - _Requirements: 3.6, 3.7_
  - [~] 7.7 Tạo `src/pages/api/contact-requests.ts` — POST /api/contact-requests
    - Validate `contactRequestSchema`, rate limit 10/min/IP
    - Insert vào DB, trả 201
    - _Requirements: 9.1, 9.3_
  - [~] 7.8 Tạo `src/pages/api/chat/messages.ts` — POST /api/chat/messages
    - Validate input, rate limit 10/min/IP
    - Insert message, trả 201
    - _Requirements: 9.3_

- [ ] 8. Webhook route
  - [~] 8.1 Tạo `src/pages/api/webhooks/vietqr.ts` — POST /api/webhooks/vietqr
    - Xác thực chữ ký webhook bằng `WEBHOOK_SECRET` qua provider adapter
    - Trả 401 nếu chữ ký không hợp lệ
    - Parse event, extract order_code từ memo
    - Gọi `reconcileWebhook` → update payment hoặc ghi orphan
    - Ghi audit log `payment.reconciled` hoặc `payment.orphan_received`
    - _Requirements: 5.4, 5.5, 5.6, 5.7_

- [ ] 9. Admin API routes
  - [~] 9.1 Tạo `src/pages/api/admin/dashboard.ts` — GET /api/admin/dashboard
    - Auth guard + CSRF check
    - Đếm pendingOrders (status IN new, consulting, pending_confirmation)
    - Thống kê doanh thu hôm nay, đơn hôm nay
    - _Requirements: 6.7, 8.3_
  - [~] 9.2 Tạo `src/pages/api/admin/products.ts` — GET/POST /api/admin/products
    - GET: danh sách sản phẩm (all statuses) với phân trang
    - POST: tạo sản phẩm mới, validate input, audit log
    - _Requirements: 8.3, 9.1_
  - [~] 9.3 Tạo `src/pages/api/admin/products/[id].ts` — PATCH /api/admin/products/:id
    - Cập nhật sản phẩm, validate, audit log
    - _Requirements: 9.1, 13.3_
  - [~] 9.4 Tạo `src/pages/api/admin/orders.ts` — GET /api/admin/orders
    - Danh sách đơn hàng với filter theo status, phân trang
    - _Requirements: 8.3_
  - [~] 9.5 Tạo `src/pages/api/admin/orders/[id]/status.ts` — PATCH
    - Validate `updateStatusSchema`, gọi `updateOrderStatus`
    - Trả 409 `illegal_status_transition` nếu không hợp lệ
    - _Requirements: 11.2, 11.3, 11.4, 11.5_
  - [~] 9.6 Tạo `src/pages/api/admin/inventory/movements.ts` — POST
    - Nhập/xuất kho thủ công, ghi inventory_movements + cập nhật stock_qty
    - Audit log `inventory.manual_adjustment`
    - _Requirements: 4.3, 13.3_
  - [~] 9.7 Tạo `src/pages/api/admin/pricing/suggest.ts` — POST
    - Gọi `selectRule` + `calculateRetailPrice` cho danh sách sản phẩm
    - Trả `suggested_retail_price`, `applied_rule_id`, `applied_rule_scope`
    - _Requirements: 12.4_
  - [~] 9.8 Tạo `src/pages/api/admin/pricing/apply.ts` — POST
    - Cập nhật `products.retail_price` cho danh sách product_id
    - Ghi audit log `pricing.applied` với before/after giá
    - _Requirements: 12.5_
  - [~] 9.9 Tạo `src/pages/api/admin/promotions.ts` — GET/POST
    - CRUD khuyến mãi, validate input, audit log
    - _Requirements: 9.1, 13.3_
  - [~] 9.10 Tạo `src/pages/api/admin/payments/orphans.ts` — GET
    - Danh sách payments WHERE order_id IS NULL
    - _Requirements: 5.8_
  - [~] 9.11 Tạo `src/pages/api/admin/payments/reconcile.ts` — POST
    - Gán payment mồ côi vào đơn cụ thể
    - Cập nhật payment status + order payment_status
    - Audit log `payment.reconciled`
    - _Requirements: 5.8, 13.5_

- [~] 10. Checkpoint — API routes hoàn tất
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 11. Agent API routes
  - [~] 11.1 Tạo `src/pages/api/agent/products/today-prices.ts` — GET
    - Auth guard (bearer token), rate limit 60/min
    - Trả danh sách sản phẩm active với giá hôm nay
    - _Requirements: 7.1, 7.4, 7.6_
  - [~] 11.2 Tạo `src/pages/api/agent/promotions/active.ts` — GET
    - Auth guard, trả khuyến mãi đang chạy
    - _Requirements: 7.1, 7.4_
  - [~] 11.3 Tạo `src/pages/api/agent/orders.ts` — POST
    - Auth guard, validate `agentCreateOrderSchema`
    - Gọi `createOrder` với cùng đường ghi tồn kho + audit như public
    - _Requirements: 7.4, 7.5_
  - [~] 11.4 Tạo `src/pages/api/agent/orders/[id]/status.ts` — PATCH
    - Auth guard, validate, gọi `updateOrderStatus`
    - _Requirements: 7.4, 11.3_
  - [~] 11.5 Tạo `src/pages/api/agent/conversations.ts` — POST
    - Auth guard, tạo conversation mới
    - _Requirements: 7.4_
  - [~] 11.6 Tạo `src/pages/api/agent/messages.ts` — POST
    - Auth guard, gửi tin nhắn vào conversation
    - _Requirements: 7.4_

- [ ] 12. Component primitives
  - [~] 12.1 Tạo `src/components/primitives/Button.astro`
    - Props: variant (primary/secondary/ghost/danger), size (sm/md/lg), disabled
    - Accessible: focus visible, contrast ratio >= 4.5:1
    - _Requirements: 2.5, 2.6_
  - [~] 12.2 Tạo `src/components/primitives/Input.astro`
    - Props: type (text/number/tel/textarea), error state, disabled
    - Label association, error message display
    - _Requirements: 2.5, 2.6_
  - [~] 12.3 Tạo `src/components/primitives/Card.astro`
    - Props: variant (elevated/outlined/flat)
    - Slot cho content
    - _Requirements: 2.6_
  - [~] 12.4 Tạo `src/components/primitives/Field.astro`
    - Bọc Input với label và thông báo lỗi
    - Props: label, error, required
    - _Requirements: 2.6_
  - [~] 12.5 Tạo `src/components/primitives/Badge.astro`
    - Props: variant (success/warning/error/info/neutral)
    - Dùng cho status display
    - _Requirements: 2.6_
  - [~] 12.6 Tạo `src/components/primitives/Table.astro`
    - Responsive: scroll ngang trên mobile
    - Density: normal/compact (cho admin)
    - _Requirements: 2.6, 2.7_
  - [~] 12.7 Tạo `src/components/primitives/Toast.astro`
    - Props: variant (success/error/info), auto-dismiss 5s
    - _Requirements: 2.6_
  - [~] 12.8 Tạo `src/components/primitives/Toolbar.astro`
    - Chứa actions + filters cho trang admin
    - Slot cho buttons và filter controls
    - _Requirements: 2.6, 2.7_

- [ ] 13. Storefront pages
  - [~] 13.1 Tạo `src/pages/index.astro` — Trang chủ
    - Hero section, sản phẩm nổi bật, CTA đặt hàng
    - Dùng StorefrontLayout, tiếng Việt
    - _Requirements: 2.4, 3.1_
  - [~] 13.2 Tạo `src/pages/san-pham/index.astro` — Danh sách sản phẩm
    - Fetch từ product-service, phân trang
    - Hiển thị ProductCard grid, responsive
    - _Requirements: 3.1, 3.2_
  - [~] 13.3 Tạo `src/pages/san-pham/[slug].astro` — Chi tiết sản phẩm
    - Hiển thị tên, ảnh, đơn vị, xuất xứ, mô tả, giá bán, giá KM, tồn kho
    - 404 page tiếng Việt nếu slug không tồn tại hoặc inactive
    - _Requirements: 3.3, 3.4_
  - [~] 13.4 Tạo `src/pages/gio-hang.astro` — Giỏ hàng
    - Render shell, CartManager island xử lý localStorage + re-quote
    - _Requirements: 3.1_
  - [~] 13.5 Tạo `src/pages/dat-hang.astro` — Form đặt hàng nhanh
    - Form fields: items, receiverName, receiverPhone, shippingAddress, paymentMethod, deliveryNote
    - Submit gọi POST /api/orders
    - _Requirements: 3.1, 3.5_
  - [~] 13.6 Tạo `src/pages/dat-hang/thanh-cong.astro` — Xác nhận đặt hàng
    - Hiển thị order_code, hướng dẫn thanh toán
    - VietQR display (island) nếu paymentMethod là bank
    - _Requirements: 3.5_
  - [~] 13.7 Tạo `src/pages/tra-cuu-don.astro` — Tra cứu đơn
    - Form nhập mã đơn + SĐT
    - Hiển thị kết quả tra cứu (TrackingResult component)
    - _Requirements: 3.1, 3.6_
  - [~] 13.8 Tạo `src/pages/lien-he.astro` — Form liên hệ
    - Form gửi contact request
    - _Requirements: 3.1_
  - [~] 13.9 Tạo `src/pages/chinh-sach.astro` — Chính sách mua hàng
    - Nội dung tĩnh tiếng Việt
    - _Requirements: 3.1, 2.4_

- [ ] 14. Admin pages
  - [~] 14.1 Tạo `src/pages/admin/index.astro` — Dashboard
    - Hiển thị đơn chờ xử lý, doanh thu hôm nay
    - Dùng AdminLayout (auth-guarded, CSRF)
    - _Requirements: 6.7, 8.3_
  - [~] 14.2 Tạo `src/pages/admin/san-pham.astro` — Quản lý sản phẩm
    - Bảng sản phẩm, CRUD actions
    - Render dữ liệu qua Astro binding (chống XSS)
    - _Requirements: 6.1, 6.2, 8.3_
  - [~] 14.3 Tạo `src/pages/admin/don-hang.astro` — Danh sách đơn hàng
    - Bảng đơn hàng, filter theo status
    - _Requirements: 8.3_
  - [~] 14.4 Tạo `src/pages/admin/don-hang/[id].astro` — Chi tiết đơn + chuyển trạng thái
    - Hiển thị chi tiết đơn, items, payment status
    - Form chuyển trạng thái (chỉ hiện transitions hợp lệ)
    - _Requirements: 11.3, 8.3_
  - [~] 14.5 Tạo `src/pages/admin/ton-kho.astro` — Tồn kho
    - Bảng tồn kho, form nhập/xuất kho
    - _Requirements: 8.3_
  - [~] 14.6 Tạo `src/pages/admin/gia.astro` — Pricing rules + suggest/apply
    - Quản lý price_rules, nút suggest giá, nút apply giá
    - _Requirements: 12.4, 12.5_
  - [~] 14.7 Tạo `src/pages/admin/khuyen-mai.astro` — Quản lý khuyến mãi
    - CRUD promotions
    - _Requirements: 8.3_
  - [~] 14.8 Tạo `src/pages/admin/giao-hang.astro` — Quản lý vận chuyển
    - Danh sách đơn cần giao
    - _Requirements: 8.3_
  - [~] 14.9 Tạo `src/pages/admin/tu-van.astro` — Quản lý tư vấn/contact
    - Danh sách contact requests
    - _Requirements: 8.3_
  - [~] 14.10 Tạo `src/pages/admin/hoi-thoai.astro` — Hội thoại khách hàng
    - Danh sách conversations + messages
    - _Requirements: 8.3_
  - [~] 14.11 Tạo `src/pages/admin/doi-soat.astro` — Đối soát thanh toán
    - Danh sách payment mồ côi, form gán vào đơn
    - _Requirements: 5.8_

- [ ] 15. Islands (client-side interactive)
  - [~] 15.1 Tạo `src/islands/CartManager.tsx` — localStorage cart + re-quote
    - Quản lý giỏ hàng trong localStorage
    - Gọi POST /api/cart/quote trước khi submit
    - Hiển thị items, quantity controls, tổng tiền
    - _Requirements: 3.1, 4.1_
  - [~] 15.2 Tạo `src/islands/VietQRDisplay.tsx` — QR code render
    - Nhận VietQR payload props, render QR code image
    - Hiển thị thông tin chuyển khoản (STK, tên, số tiền, nội dung)
    - _Requirements: 5.2_
  - [~] 15.3 Tạo `src/islands/ToastContainer.tsx` — Toast notifications
    - Global toast container, auto-dismiss 5s
    - Variants: success, error, info
    - _Requirements: 2.6_

- [~] 16. Checkpoint — UI hoàn tất
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 17. Unit tests
  - [~] 17.1 Tạo `tests/unit/order-service.test.ts`
    - Test `quoteCart`: giỏ rỗng, sản phẩm inactive, thiếu tồn kho, đủ tồn kho
    - Test tính đúng subtotal, shippingFee, grandTotal
    - **Property 5: Shipping fee calculation** — subtotal < 300k → 20k, >= 300k → 0
    - **Property 6: Quote rejects unavailable products**
    - **Validates: Requirements 4.1, 4.7, 14.1**
  - [~] 17.2 Tạo `tests/unit/pricing-service.test.ts`
    - Test thứ tự ưu tiên rule: product > category > all
    - Test công thức retail_price với ít nhất 3 cặp input/expected
    - Test default rule khi không có rule khớp
    - **Property 12: Pricing rule priority selection**
    - **Property 13: Pricing formula correctness**
    - **Validates: Requirements 12.1, 12.2, 12.3, 14.3**
  - [~] 17.3 Tạo `tests/unit/payment-service.test.ts`
    - Test memo format `VF{order_code}` đúng
    - Test VietQR payload chứa đầy đủ trường bắt buộc
    - Test xác thực chữ ký webhook (1 case hợp lệ, 1 case sai)
    - **Property 8: VietQR memo format and payload completeness**
    - **Property 9: Webhook signature verification**
    - **Validates: Requirements 5.2, 5.5, 14.4, 14.5**
  - [~] 17.4 Tạo `tests/unit/order-status.test.ts`
    - Test tất cả transitions hợp lệ thành công
    - Test transitions không hợp lệ bị từ chối
    - Test terminal states không có transition ra
    - **Property 11: Status transition state machine**
    - **Validates: Requirements 11.1, 11.3, 11.4**
  - [~] 17.5 Tạo `tests/unit/customer-service.test.ts`
    - Test phone normalization idempotent
    - Test dedupe: cùng phone → cùng customer
    - Test merge trường rỗng
    - **Property 14: Customer phone normalization idempotence**
    - **Validates: Requirements 10.1, 10.3**
  - [~] 17.6 Tạo `tests/unit/rate-limit.test.ts`
    - Test cho phép N requests trong window
    - Test từ chối request thứ N+1 với Retry-After header
    - **Property 17: Rate limiter enforcement**
    - **Validates: Requirements 9.3, 9.5**
  - [~] 17.7 Tạo `tests/unit/validation.test.ts`
    - Test reject ASCII control chars trong safeString fields
    - Test valid input passes, invalid input returns details
    - **Property 18: Input validation rejects control characters**
    - **Property 20: Audit logger excludes sensitive fields**
    - **Validates: Requirements 9.2, 9.6, 13.4**

- [ ] 18. Integration tests
  - [~] 18.1 Tạo `tests/integration/create-order.test.ts`
    - Test trên D1 local (Miniflare): đơn được ghi, stock_qty giảm
    - Test inventory_movements type `order_reserved` được ghi
    - Test audit log `order.created` được tạo
    - Test customer dedupe theo phone
    - **Property 1: Atomic stock deduction and movement recording**
    - **Property 2: Concurrent stock protection**
    - **Validates: Requirements 4.2, 4.3, 4.4, 10.1, 14.2**
  - [~] 18.2 Tạo `tests/integration/webhook-reconcile.test.ts`
    - Test webhook hợp lệ → payment status updated
    - Test webhook memo không khớp → orphan payment created
    - Test webhook chữ ký sai → 401
    - **Property 10: Webhook reconciliation correctness**
    - **Validates: Requirements 5.5, 5.6, 5.7**
  - [~] 18.3 Tạo `tests/integration/status-transition.test.ts`
    - Test chuyển trạng thái hợp lệ thành công + audit log
    - Test chuyển trạng thái không hợp lệ → 409 `illegal_status_transition`
    - Test cancel từ pre-delivered → stock restored
    - **Property 3: Cancel restores stock**
    - **Property 4: Delivered does not change stock**
    - **Property 11: Status transition state machine**
    - **Validates: Requirements 4.5, 4.6, 11.3, 11.4, 14.6**

- [ ] 19. Cập nhật smoke/E2E test
  - [~] 19.1 Cập nhật `scripts/smoke-production.mjs` cho Astro routes mới
    - Kiểm tra GET /api/health trả 200
    - Kiểm tra các trang storefront trả 200
    - Kiểm tra admin redirect khi chưa auth
    - _Requirements: 1.4, 3.1_
  - [~] 19.2 Cập nhật `scripts/e2e-production.mjs` cho luồng đặt hàng mới
    - Test flow: xem sản phẩm → quote giỏ → tạo đơn → tra cứu đơn
    - _Requirements: 3.5, 3.6_

- [ ] 20. Cập nhật seed data
  - [~] 20.1 Cập nhật `seeds/seed.sql` cho schema mới
    - Thêm seed data cho `price_rules` với scope all/category/product
    - Thêm seed payments (bao gồm orphan payment mẫu)
    - Đảm bảo customers có phone unique
    - Cập nhật products với retail_price theo pricing formula
    - _Requirements: 12.1, 5.7, 10.6_

- [~] 21. Final checkpoint — Toàn bộ tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- Integration tests chạy trên D1 local (Miniflare) qua `@cloudflare/vitest-pool-workers`
- Ngôn ngữ implementation: TypeScript (Astro + @astrojs/cloudflare)
- Tất cả text hướng khách: tiếng Việt có dấu; identifiers/code: English

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.4", "1.5"] },
    { "id": 1, "tasks": ["2.1", "2.2", "3.1", "6.8"] },
    { "id": 2, "tasks": ["2.3", "4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "4.8", "4.9", "4.10"] },
    { "id": 3, "tasks": ["2.4", "2.5", "6.1", "6.2", "6.3", "6.4"] },
    { "id": 4, "tasks": ["6.5", "6.6", "6.7"] },
    { "id": 5, "tasks": ["7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "7.7", "7.8", "8.1"] },
    { "id": 6, "tasks": ["9.1", "9.2", "9.3", "9.4", "9.5", "9.6", "9.7", "9.8", "9.9", "9.10", "9.11"] },
    { "id": 7, "tasks": ["11.1", "11.2", "11.3", "11.4", "11.5", "11.6"] },
    { "id": 8, "tasks": ["12.1", "12.2", "12.3", "12.4", "12.5", "12.6", "12.7", "12.8"] },
    { "id": 9, "tasks": ["13.1", "13.2", "13.3", "13.4", "13.5", "13.6", "13.7", "13.8", "13.9"] },
    { "id": 10, "tasks": ["14.1", "14.2", "14.3", "14.4", "14.5", "14.6", "14.7", "14.8", "14.9", "14.10", "14.11"] },
    { "id": 11, "tasks": ["15.1", "15.2", "15.3"] },
    { "id": 12, "tasks": ["17.1", "17.2", "17.3", "17.4", "17.5", "17.6", "17.7"] },
    { "id": 13, "tasks": ["18.1", "18.2", "18.3"] },
    { "id": 14, "tasks": ["19.1", "19.2", "20.1"] }
  ]
}
```
