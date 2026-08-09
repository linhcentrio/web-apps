# Tài liệu Thiết kế — Vinh Fruit Redesign

## Overview

Tái thiết kế toàn bộ nền tảng Vinh Fruit Commerce từ Hono sang Astro + `@astrojs/cloudflare`. Giữ nguyên schema D1 hiện tại, bổ sung migration mới cho payment orphans, customer dedupe index, và pricing rule scope columns. Hệ thống bao gồm storefront công khai (mobile-first, tiếng Việt), admin dashboard (CSRF-protected), Agent API (bearer token), và tích hợp thanh toán VietQR động với webhook đối soát tự động.

## Architecture

Hệ thống được xây dựng lại trên **Astro** với adapter `@astrojs/cloudflare`, output `server`, deploy qua Cloudflare Pages. Database giữ nguyên **Cloudflare D1** với schema hiện tại (0001, 0002) và bổ sung migration `0003_redesign.sql`.

### Stack chính

| Layer | Công nghệ |
|-------|-----------|
| Framework | Astro 5.x + @astrojs/cloudflare |
| Runtime | Cloudflare Workers (edge SSR) |
| Database | Cloudflare D1 (SQLite) |
| KV Store | Cloudflare KV (rate limit) |
| Validation | Zod |
| Testing | Vitest + @cloudflare/vitest-pool-workers |
| Styling | CSS custom properties (design tokens) |
| Font | Be Vietnam Pro + Inter (self-host) |


## Components and Interfaces

### Cấu trúc Thư mục

```text
vinh-fruit-commerce/
├── astro.config.mjs
├── wrangler.jsonc
├── package.json
├── tsconfig.json
├── migrations/
│   ├── 0001_initial_schema.sql
│   ├── 0002_ops_modules.sql
│   └── 0003_redesign.sql
├── seeds/
│   └── seed.sql
├── public/
│   └── fonts/                    # Self-hosted Be Vietnam Pro + Inter
├── src/
│   ├── pages/
│   │   ├── index.astro           # Trang chủ
│   │   ├── san-pham/
│   │   │   ├── index.astro       # Danh sách sản phẩm
│   │   │   └── [slug].astro      # Chi tiết sản phẩm
│   │   ├── gio-hang.astro
│   │   ├── dat-hang.astro
│   │   ├── dat-hang/
│   │   │   └── thanh-cong.astro
│   │   ├── tra-cuu-don.astro
│   │   ├── lien-he.astro
│   │   ├── chinh-sach.astro
│   │   ├── admin/
│   │   │   ├── index.astro       # Dashboard
│   │   │   ├── san-pham.astro
│   │   │   ├── don-hang.astro
│   │   │   ├── don-hang/
│   │   │   │   └── [id].astro
│   │   │   ├── ton-kho.astro
│   │   │   ├── gia.astro
│   │   │   ├── khuyen-mai.astro
│   │   │   ├── giao-hang.astro
│   │   │   ├── tu-van.astro
│   │   │   ├── hoi-thoai.astro
│   │   │   └── doi-soat.astro
│   │   └── api/
│   │       ├── health.ts
│   │       ├── products.ts
│   │       ├── products/[slug].ts
│   │       ├── cart/quote.ts
│   │       ├── orders.ts
│   │       ├── orders/track.ts
│   │       ├── contact-requests.ts
│   │       ├── chat/messages.ts
│   │       ├── webhooks/
│   │       │   └── vietqr.ts
│   │       ├── admin/
│   │       │   ├── dashboard.ts
│   │       │   ├── products.ts
│   │       │   ├── products/[id].ts
│   │       │   ├── orders.ts
│   │       │   ├── orders/[id]/status.ts
│   │       │   ├── inventory/movements.ts
│   │       │   ├── pricing/suggest.ts
│   │       │   ├── pricing/apply.ts
│   │       │   ├── promotions.ts
│   │       │   ├── payments/orphans.ts
│   │       │   └── payments/reconcile.ts
│   │       └── agent/
│   │           ├── products/today-prices.ts
│   │           ├── promotions/active.ts
│   │           ├── orders.ts
│   │           ├── orders/[id]/status.ts
│   │           ├── conversations.ts
│   │           └── messages.ts
│   ├── components/               # Astro components (server-rendered)
│   │   ├── primitives/
│   │   │   ├── Button.astro
│   │   │   ├── Input.astro
│   │   │   ├── Card.astro
│   │   │   ├── Field.astro
│   │   │   ├── Dialog.astro
│   │   │   ├── Badge.astro
│   │   │   ├── Table.astro
│   │   │   ├── Toast.astro
│   │   │   └── Toolbar.astro
│   │   ├── storefront/
│   │   │   ├── ProductCard.astro
│   │   │   ├── CartItem.astro
│   │   │   ├── OrderForm.astro
│   │   │   └── TrackingResult.astro
│   │   └── admin/
│   │       ├── OrderRow.astro
│   │       ├── ProductRow.astro
│   │       ├── StatusBadge.astro
│   │       └── ReconcileRow.astro
│   ├── layouts/
│   │   ├── BaseLayout.astro      # HTML shell, fonts, tokens
│   │   ├── StorefrontLayout.astro
│   │   └── AdminLayout.astro     # CSRF token mint, CSP header
│   ├── islands/                  # Client-side interactive (Astro islands)
│   │   ├── CartManager.tsx       # localStorage cart + re-quote
│   │   ├── VietQRDisplay.tsx     # QR code render
│   │   └── ToastContainer.tsx
│   ├── lib/
│   │   ├── db.ts                 # D1 helper (all, first, batch)
│   │   ├── payments.ts           # Payment adapter interface + VietQR
│   │   ├── payments/
│   │   │   ├── payos-adapter.ts
│   │   │   └── sepay-adapter.ts
│   │   ├── auth.ts               # Auth guard (admin session, agent bearer)
│   │   ├── validation.ts         # Zod schemas registry
│   │   ├── rate-limit.ts         # KV-based rate limiter
│   │   ├── csrf.ts               # Double-submit cookie CSRF
│   │   ├── audit.ts              # Audit logger helper
│   │   ├── id.ts                 # ID + order code generator
│   │   ├── money.ts              # Money utilities
│   │   ├── sanitize.ts           # HTML sanitizer (allowlist)
│   │   └── phone.ts              # Phone normalization
│   ├── domain/
│   │   ├── order-service.ts
│   │   ├── order-status.ts       # Status enum + transition table
│   │   ├── product-service.ts
│   │   ├── pricing-service.ts
│   │   ├── customer-service.ts
│   │   ├── payment-service.ts
│   │   └── models.ts
│   └── styles/
│       └── tokens.css            # Design system tokens
└── tests/
    ├── unit/
    │   ├── order-service.test.ts
    │   ├── pricing-service.test.ts
    │   ├── payment-service.test.ts
    │   ├── order-status.test.ts
    │   ├── customer-service.test.ts
    │   ├── rate-limit.test.ts
    │   └── validation.test.ts
    └── integration/
        ├── create-order.test.ts
        ├── webhook-reconcile.test.ts
        └── status-transition.test.ts
```

## Data Models

### Design System — "Fresh & Local"

### 3.1 Token màu

```css
/* src/styles/tokens.css */
:root {
  /* Primary — Leaf Green */
  --color-leaf-50: #f0fdf4;
  --color-leaf-100: #dcfce7;
  --color-leaf-200: #bbf7d0;
  --color-leaf-300: #86efac;
  --color-leaf-400: #4ade80;
  --color-leaf-500: #22c55e;
  --color-leaf-600: #16a34a;
  --color-leaf-700: #15803d;
  --color-leaf-800: #166534;
  --color-leaf-900: #14532d;

  /* Accent — Orange Earth */
  --color-orange-50: #fff7ed;
  --color-orange-100: #ffedd5;
  --color-orange-200: #fed7aa;
  --color-orange-300: #fdba74;
  --color-orange-400: #fb923c;
  --color-orange-500: #f97316;
  --color-orange-600: #ea580c;
  --color-orange-700: #c2410c;

  /* Background — Cream */
  --color-cream-50: #fffbf5;
  --color-cream-100: #fef3e2;
  --color-cream-200: #fde8c8;

  /* Neutral */
  --color-neutral-50: #fafafa;
  --color-neutral-100: #f5f5f5;
  --color-neutral-200: #e5e5e5;
  --color-neutral-300: #d4d4d4;
  --color-neutral-400: #a3a3a3;
  --color-neutral-500: #737373;
  --color-neutral-600: #525252;
  --color-neutral-700: #404040;
  --color-neutral-800: #262626;
  --color-neutral-900: #171717;

  /* Semantic */
  --color-success: var(--color-leaf-600);
  --color-warning: var(--color-orange-500);
  --color-error: #dc2626;
  --color-info: #2563eb;
}
```

### 3.2 Typography

```css
:root {
  --font-heading: 'Be Vietnam Pro', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;

  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */

  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;

  --weight-normal: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;
}
```

### 3.3 Spacing, Radius, Shadow

```css
:root {
  /* Spacing scale (4px base) */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */

  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-full: 9999px;

  /* Shadow */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0,0,0,0.1);
}
```

### 3.4 Component Primitives

| Component | Mô tả | Variants |
|-----------|--------|----------|
| Button | Nút bấm | `primary`, `secondary`, `ghost`, `danger`; size `sm`, `md`, `lg` |
| Input | Trường nhập | `text`, `number`, `tel`, `textarea`; state `error`, `disabled` |
| Card | Khung chứa | `elevated`, `outlined`, `flat` |
| Field | Label + Input + Error | Bọc Input với label và thông báo lỗi |
| Dialog | Modal overlay | `confirm`, `form`; có backdrop click-to-close |
| Badge | Nhãn trạng thái | Màu theo status: `success`, `warning`, `error`, `info`, `neutral` |
| Table | Bảng dữ liệu | Responsive (scroll ngang trên mobile), density `normal`/`compact` |
| Toast | Thông báo tạm | `success`, `error`, `info`; auto-dismiss 5s |
| Toolbar | Thanh công cụ | Chứa actions + filters cho trang admin |

---

### Route Map

### 4.1 Public Routes (SSR)

| Route | Mô tả |
|-------|--------|
| `/` | Trang chủ — hero, sản phẩm nổi bật, CTA |
| `/san-pham` | Danh sách sản phẩm (phân trang) |
| `/san-pham/[slug]` | Chi tiết sản phẩm |
| `/gio-hang` | Giỏ hàng (island client-side) |
| `/dat-hang` | Form đặt hàng nhanh |
| `/dat-hang/thanh-cong` | Xác nhận đặt hàng + VietQR (nếu bank) |
| `/tra-cuu-don` | Tra cứu đơn theo mã + SĐT |
| `/lien-he` | Form liên hệ |
| `/chinh-sach` | Chính sách mua hàng, đổi trả |

### 4.2 Admin Routes (SSR, auth-guarded)

| Route | Mô tả |
|-------|--------|
| `/admin` | Dashboard — đơn chờ, doanh thu hôm nay |
| `/admin/san-pham` | Quản lý sản phẩm |
| `/admin/don-hang` | Danh sách đơn hàng |
| `/admin/don-hang/[id]` | Chi tiết đơn + chuyển trạng thái |
| `/admin/ton-kho` | Tồn kho + nhập/xuất |
| `/admin/gia` | Pricing rules + suggest/apply |
| `/admin/khuyen-mai` | Quản lý khuyến mãi |
| `/admin/giao-hang` | Quản lý vận chuyển |
| `/admin/tu-van` | Quản lý tư vấn/contact |
| `/admin/hoi-thoai` | Hội thoại khách hàng |
| `/admin/doi-soat` | Đối soát thanh toán (orphan payments) |

### 4.3 API Routes

| Namespace | Endpoint | Method | Mô tả |
|-----------|----------|--------|--------|
| Public | `/api/health` | GET | Health check |
| Public | `/api/products` | GET | Danh sách sản phẩm (phân trang) |
| Public | `/api/products/[slug]` | GET | Chi tiết sản phẩm |
| Public | `/api/cart/quote` | POST | Báo giá giỏ hàng (server re-quote) |
| Public | `/api/orders` | POST | Tạo đơn hàng |
| Public | `/api/orders/track` | GET | Tra cứu đơn |
| Public | `/api/contact-requests` | POST | Gửi liên hệ |
| Public | `/api/chat/messages` | POST | Gửi tin nhắn chat |
| Webhook | `/api/webhooks/vietqr` | POST | Webhook đối soát VietQR |
| Admin | `/api/admin/dashboard` | GET | Thống kê dashboard |
| Admin | `/api/admin/products` | GET/POST | CRUD sản phẩm |
| Admin | `/api/admin/products/[id]` | PATCH | Cập nhật sản phẩm |
| Admin | `/api/admin/orders` | GET | Danh sách đơn |
| Admin | `/api/admin/orders/[id]/status` | PATCH | Chuyển trạng thái |
| Admin | `/api/admin/inventory/movements` | POST | Nhập/xuất kho |
| Admin | `/api/admin/pricing/suggest` | POST | Gợi ý giá |
| Admin | `/api/admin/pricing/apply` | POST | Áp dụng giá |
| Admin | `/api/admin/promotions` | GET/POST | CRUD khuyến mãi |
| Admin | `/api/admin/payments/orphans` | GET | Danh sách payment mồ côi |
| Admin | `/api/admin/payments/reconcile` | POST | Gán payment vào đơn |
| Agent | `/api/agent/products/today-prices` | GET | Giá hôm nay |
| Agent | `/api/agent/promotions/active` | GET | KM đang chạy |
| Agent | `/api/agent/orders` | POST | Tạo đơn từ agent |
| Agent | `/api/agent/orders/[id]/status` | PATCH | Cập nhật trạng thái |
| Agent | `/api/agent/conversations` | POST | Tạo hội thoại |
| Agent | `/api/agent/messages` | POST | Gửi tin nhắn |

---

### Domain Services & Interfaces

### 5.1 Order Status — State Machine

```typescript
// src/domain/order-status.ts

export const ORDER_STATUSES = [
  'new', 'consulting', 'pending_confirmation', 'confirmed',
  'waiting_deposit', 'preparing', 'ready_to_ship', 'shipping',
  'delivered', 'completed', 'cancelled', 'returned'
] as const;

export type OrderStatus = typeof ORDER_STATUSES[number];

export const TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  new: ['consulting', 'pending_confirmation', 'cancelled'],
  consulting: ['pending_confirmation', 'cancelled'],
  pending_confirmation: ['confirmed', 'cancelled'],
  confirmed: ['waiting_deposit', 'preparing', 'cancelled'],
  waiting_deposit: ['preparing', 'cancelled'],
  preparing: ['ready_to_ship', 'cancelled'],
  ready_to_ship: ['shipping'],
  shipping: ['delivered', 'returned'],
  delivered: ['completed', 'returned'],
  completed: [],
  cancelled: [],
  returned: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return TRANSITIONS[from]?.includes(to) ?? false;
}

export function isTerminal(status: OrderStatus): boolean {
  return TRANSITIONS[status]?.length === 0;
}

/** Trạng thái trước delivered — cho phép cancel release stock */
export function isBeforeDelivered(status: OrderStatus): boolean {
  const beforeDelivered: OrderStatus[] = [
    'new', 'consulting', 'pending_confirmation', 'confirmed',
    'waiting_deposit', 'preparing', 'ready_to_ship', 'shipping'
  ];
  return beforeDelivered.includes(status);
}
```

### 5.2 Order Service — Create Order Flow

```mermaid
sequenceDiagram
    participant Client
    participant API as POST /api/orders
    participant Validator
    participant OrderSvc as Order_Service
    participant CustomerSvc as Customer_Service
    participant D1

    Client->>API: { items, receiver, paymentMethod }
    API->>Validator: validate(createOrderSchema, body)
    alt Invalid
        Validator-->>API: 400 invalid_input
    end
    API->>OrderSvc: createOrder(db, input)
    OrderSvc->>OrderSvc: quoteCart(db, items)
    Note over OrderSvc: Check status=active, stock >= qty
    alt Stock insufficient
        OrderSvc-->>API: throw stock_not_enough:{productId}
    end
    OrderSvc->>CustomerSvc: findOrCreate(db, customer)
    CustomerSvc->>D1: SELECT customers WHERE phone_normalized = ?
    alt Exists
        CustomerSvc->>D1: UPDATE customers SET empty fields
    else New
        CustomerSvc->>D1: INSERT customers
    end
    OrderSvc->>D1: BEGIN batch
    Note over D1: INSERT orders
    Note over D1: INSERT order_items (each)
    Note over D1: UPDATE products SET stock_qty = stock_qty - qty WHERE stock_qty >= qty
    Note over D1: INSERT inventory_movements (type=order_reserved)
    Note over D1: INSERT payments (if bank)
    Note over D1: INSERT audit_logs (order.created)
    D1-->>OrderSvc: batch result
    alt Any UPDATE affected 0 rows
        OrderSvc-->>API: throw stock_not_enough (atomic check failed)
    end
    OrderSvc-->>API: order with code + payment info
    API-->>Client: 201 { orderCode, paymentInfo }
```

#### Atomic Stock Deduction

Sử dụng D1 batch statements để đảm bảo atomicity:

```typescript
// Trong createOrder — batch execution
const stockUpdates = quote.items.map(item =>
  db.prepare(
    `UPDATE products SET stock_qty = stock_qty - ?, updated_at = ?
     WHERE id = ? AND stock_qty >= ?`
  ).bind(item.quantity, now, item.productId, item.quantity)
);

const batchResult = await db.batch([
  insertOrder,
  ...insertOrderItems,
  ...stockUpdates,
  ...insertMovements,
  insertPayment,
  insertAuditLog,
]);

// Kiểm tra mỗi stock update có affected row
for (let i = 0; i < stockUpdates.length; i++) {
  const result = batchResult[2 + i]; // offset sau order + items
  if (result.meta.changes === 0) {
    // Rollback: D1 batch là atomic, nếu fail thì toàn bộ rollback
    throw new Error(`stock_not_enough:${quote.items[i].productId}`);
  }
}
```

> **Lưu ý**: D1 `batch()` chạy trong một transaction. Nếu bất kỳ statement nào throw, toàn bộ batch rollback. Tuy nhiên `UPDATE ... WHERE stock_qty >= ?` không throw khi 0 rows affected — cần kiểm tra `meta.changes` sau batch và throw manually để trigger retry logic ở caller.

### 5.3 Pricing Service

```typescript
// src/domain/pricing-service.ts

export interface PriceRule {
  id: string;
  name: string;
  scope: 'all' | 'category' | 'product';
  product_id?: string | null;
  category_id?: string | null;
  margin_percent: number;
  handling_fee: number;
  waste_percent: number;
  rounding_step: number;
  is_active: number;
}

const DEFAULT_RULE: Omit<PriceRule, 'id' | 'name' | 'is_active'> = {
  scope: 'all',
  margin_percent: 30,
  handling_fee: 0,
  waste_percent: 0,
  rounding_step: 1000,
};

export function selectRule(
  rules: PriceRule[],
  productId: string,
  categoryId: string | null
): PriceRule | null {
  // Priority: product > category > all
  const productRule = rules.find(
    r => r.scope === 'product' && r.product_id === productId && r.is_active
  );
  if (productRule) return productRule;

  const categoryRule = rules.find(
    r => r.scope === 'category' && r.category_id === categoryId && r.is_active
  );
  if (categoryRule) return categoryRule;

  const allRule = rules.find(r => r.scope === 'all' && r.is_active);
  return allRule ?? null;
}

export function calculateRetailPrice(
  costPrice: number,
  rule?: Pick<PriceRule, 'margin_percent' | 'handling_fee' | 'waste_percent' | 'rounding_step'> | null
): number {
  const r = rule ?? DEFAULT_RULE;
  const base = costPrice * (1 + r.waste_percent / 100);
  const price = base * (1 + r.margin_percent / 100) + r.handling_fee;
  return Math.ceil(price / r.rounding_step) * r.rounding_step;
}
```

### 5.4 Payment Service & VietQR

```typescript
// src/lib/payments.ts

export interface VietQRPayload {
  accountNumber: string;
  accountName: string;
  bankBin: string;
  amount: number;
  addInfo: string; // memo
}

export interface WebhookEvent {
  amount: number;
  description: string; // chứa memo
  transactionDate: string;
  referenceNumber: string;
  signature?: string;
}

export interface PaymentProvider {
  /** Xác thực chữ ký webhook */
  verifyWebhook(payload: unknown, secret: string): boolean;
  /** Parse event thành WebhookEvent chuẩn */
  parsePayment(payload: unknown): WebhookEvent;
}

export function generateMemo(orderCode: string): string {
  // Format: VF{order_code} — không dấu, không khoảng trắng thừa
  return `VF${orderCode}`;
}

export function buildVietQRPayload(
  orderCode: string,
  amount: number,
  env: { BANK_ACCOUNT_NUMBER: string; BANK_ACCOUNT_NAME: string; BANK_BIN: string }
): VietQRPayload {
  return {
    accountNumber: env.BANK_ACCOUNT_NUMBER,
    accountName: env.BANK_ACCOUNT_NAME,
    bankBin: env.BANK_BIN,
    amount,
    addInfo: generateMemo(orderCode),
  };
}
```

#### Webhook Reconcile Flow

```mermaid
sequenceDiagram
    participant Bank as VietQR Provider
    participant Webhook as POST /api/webhooks/vietqr
    participant PaySvc as Payment_Service
    participant D1

    Bank->>Webhook: { amount, description, signature, ... }
    Webhook->>PaySvc: verifyWebhook(payload, WEBHOOK_SECRET)
    alt Invalid signature
        Webhook-->>Bank: 401 Unauthorized
    end
    PaySvc->>PaySvc: parsePayment(payload) → event
    PaySvc->>PaySvc: extractOrderCode(event.description)
    alt Memo matches order_code
        PaySvc->>D1: SELECT payments WHERE transaction_ref = memo AND status = 'pending'
        PaySvc->>D1: UPDATE payments SET status='paid', paid_at=now
        PaySvc->>D1: UPDATE orders SET payment_status = 'paid'|'partially_paid'
        PaySvc->>D1: INSERT audit_logs (payment.reconciled)
        Webhook-->>Bank: 200 OK
    else Memo not matched
        PaySvc->>D1: INSERT payments (order_id=NULL, status='pending')
        PaySvc->>D1: INSERT audit_logs (payment.orphan_received)
        Webhook-->>Bank: 200 OK
    end
```

### 5.5 Customer Service — Dedupe

```typescript
// src/domain/customer-service.ts

import { normalizePhone } from '../lib/phone';

export interface CustomerInput {
  fullName?: string;
  phone?: string;
  email?: string;
  facebookId?: string;
  zaloId?: string;
}

/**
 * Tìm hoặc tạo customer theo thứ tự:
 * 1. Tìm theo phone_normalized
 * 2. Tìm theo facebook_id hoặc zalo_id (kênh phụ)
 * 3. Nếu tìm thấy → cập nhật trường rỗng
 * 4. Nếu không → tạo mới
 */
export async function findOrCreateCustomer(
  db: D1Database,
  input: CustomerInput
): Promise<{ id: string; isNew: boolean }> {
  const phoneNorm = input.phone ? normalizePhone(input.phone) : null;

  // Tìm theo phone
  if (phoneNorm) {
    const existing = await db.prepare(
      `SELECT * FROM customers WHERE phone = ? LIMIT 1`
    ).bind(phoneNorm).first();
    if (existing) {
      await mergeCustomerFields(db, existing.id as string, input);
      return { id: existing.id as string, isNew: false };
    }
  }

  // Tìm theo social ID
  if (input.facebookId) {
    const fb = await db.prepare(
      `SELECT * FROM customers WHERE facebook_id = ? LIMIT 1`
    ).bind(input.facebookId).first();
    if (fb) {
      await mergeCustomerFields(db, fb.id as string, input);
      return { id: fb.id as string, isNew: false };
    }
  }
  if (input.zaloId) {
    const zalo = await db.prepare(
      `SELECT * FROM customers WHERE zalo_id = ? LIMIT 1`
    ).bind(input.zaloId).first();
    if (zalo) {
      await mergeCustomerFields(db, zalo.id as string, input);
      return { id: zalo.id as string, isNew: false };
    }
  }

  // Tạo mới
  const id = createId('cus');
  await db.prepare(
    `INSERT INTO customers (id, full_name, phone, email, facebook_id, zalo_id, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).bind(id, input.fullName ?? '', phoneNorm ?? '', input.email ?? null,
    input.facebookId ?? null, input.zaloId ?? null, new Date().toISOString()
  ).run();
  return { id, isNew: true };
}
```

### 5.6 Phone Normalization

```typescript
// src/lib/phone.ts

/**
 * Chuẩn hoá số điện thoại: loại bỏ khoảng trắng, ký tự phi số
 * (ngoại trừ dấu + ở đầu).
 * Ví dụ: "0912 345 678" → "0912345678"
 *         "+84 912-345-678" → "+84912345678"
 */
export function normalizePhone(raw: string): string {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/[^\d]/g, '');
  return hasPlus ? `+${digits}` : digits;
}
```

### 5.7 Audit Logger

```typescript
// src/lib/audit.ts

import { createId } from './id';

const SENSITIVE_FIELDS = ['password_hash', 'token', 'csrf_token', 'secret'];

function sanitizeForLog(obj: unknown): string | null {
  if (obj == null) return null;
  const clone = { ...(obj as Record<string, unknown>) };
  for (const key of SENSITIVE_FIELDS) {
    if (key in clone) clone[key] = '[REDACTED]';
  }
  return JSON.stringify(clone);
}

export interface AuditEntry {
  actorType: 'user' | 'admin' | 'agent' | 'system';
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  before?: unknown;
  after?: unknown;
}

export async function auditLog(db: D1Database, entry: AuditEntry): Promise<void> {
  await db.prepare(
    `INSERT INTO audit_logs (id, actor_type, actor_id, action, entity_type, entity_id, before_json, after_json, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    createId('audit'),
    entry.actorType,
    entry.actorId ?? null,
    entry.action,
    entry.entityType,
    entry.entityId ?? null,
    sanitizeForLog(entry.before),
    sanitizeForLog(entry.after),
    new Date().toISOString()
  ).run();
}
```

---

### Security Layer

### 6.1 Auth Guard

```typescript
// src/lib/auth.ts

export type AuthResult =
  | { ok: true; type: 'admin'; sessionId: string }
  | { ok: true; type: 'agent'; token: string }
  | { ok: false; status: 401 | 403 | 503; message: string };

export function guardAdmin(request: Request, env: Env): AuthResult {
  // Fail-closed: production + no ADMIN_TOKEN → 503
  if (env.NODE_ENV === 'production' && !env.ADMIN_TOKEN) {
    return { ok: false, status: 503, message: 'admin_disabled' };
  }
  // Check session cookie
  const session = request.headers.get('cookie')?.match(/admin_session=([^;]+)/)?.[1];
  if (session && verifySession(session, env.ADMIN_TOKEN!)) {
    return { ok: true, type: 'admin', sessionId: session };
  }
  return { ok: false, status: 401, message: 'unauthorized' };
}

export function guardAgent(request: Request, env: Env): AuthResult {
  if (env.NODE_ENV === 'production' && !env.AGENT_API_TOKEN) {
    return { ok: false, status: 503, message: 'agent_api_disabled' };
  }
  const bearer = request.headers.get('authorization')?.replace('Bearer ', '');
  if (bearer && bearer === env.AGENT_API_TOKEN) {
    return { ok: true, type: 'agent', token: bearer };
  }
  return { ok: false, status: 401, message: 'unauthorized' };
}
```

### 6.2 CSRF — Double-Submit Cookie

```typescript
// src/lib/csrf.ts

/**
 * Double-submit cookie pattern:
 * 1. AdminLayout mint token → set cookie `csrf_token` + inject hidden field
 * 2. Mỗi mutation request gửi token qua header `x-csrf-token` hoặc body `csrf_token`
 * 3. Auth guard so khớp cookie vs header/body
 */

export function generateCsrfToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

export function validateCsrf(request: Request): boolean {
  const cookieToken = request.headers.get('cookie')
    ?.match(/csrf_token=([^;]+)/)?.[1];
  const headerToken = request.headers.get('x-csrf-token');
  const bodyToken = null; // parsed from body in middleware

  if (!cookieToken) return false;
  return cookieToken === headerToken || cookieToken === bodyToken;
}
```

### 6.3 Rate Limiter (Cloudflare KV)

```typescript
// src/lib/rate-limit.ts

export interface RateLimitConfig {
  maxRequests: number;
  windowSeconds: number;
}

export const RATE_LIMITS: Record<string, RateLimitConfig> = {
  'public:contact': { maxRequests: 10, windowSeconds: 60 },
  'public:chat': { maxRequests: 10, windowSeconds: 60 },
  'agent:default': { maxRequests: 60, windowSeconds: 60 },
};

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfter?: number;
}

export async function checkRateLimit(
  kv: KVNamespace,
  key: string, // e.g. "ip:1.2.3.4:contact" or "token:abc:agent"
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const now = Math.floor(Date.now() / 1000);
  const windowKey = `rl:${key}:${Math.floor(now / config.windowSeconds)}`;

  const current = parseInt(await kv.get(windowKey) ?? '0', 10);
  if (current >= config.maxRequests) {
    const retryAfter = config.windowSeconds - (now % config.windowSeconds);
    return { allowed: false, remaining: 0, retryAfter };
  }

  await kv.put(windowKey, String(current + 1), {
    expirationTtl: config.windowSeconds * 2,
  });
  return { allowed: true, remaining: config.maxRequests - current - 1 };
}
```

### 6.4 Validation (Zod Schemas)

```typescript
// src/lib/validation.ts

import { z } from 'zod';

/** Reject ASCII control chars < 0x20 except \n and \t */
const safeString = z.string().refine(
  s => !/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(s),
  { message: 'Chứa ký tự không hợp lệ' }
);

export const createOrderSchema = z.object({
  items: z.array(z.object({
    productId: z.string().min(1),
    quantity: z.number().positive(),
  })).min(1),
  receiverName: safeString.min(1).max(200),
  receiverPhone: z.string().min(9).max(15),
  shippingAddress: safeString.min(5).max(500),
  paymentMethod: z.enum(['cod', 'bank_deposit', 'bank_full']),
  depositAmount: z.number().nonnegative().optional(),
  deliveryNote: safeString.max(500).optional(),
});

export const updateStatusSchema = z.object({
  status: z.string().min(1),
  note: z.string().max(500).optional(),
});

export const contactRequestSchema = z.object({
  fullName: safeString.min(1).max(200),
  phone: z.string().min(9).max(15),
  email: z.string().email().optional(),
  topic: z.string().max(100).optional(),
  message: safeString.min(1).max(2000),
});

export const agentCreateOrderSchema = createOrderSchema.extend({
  channel: z.string().default('agent'),
  customer: z.object({
    fullName: z.string().optional(),
    phone: z.string().min(9).max(15),
    email: z.string().email().optional(),
    facebookId: z.string().optional(),
    zaloId: z.string().optional(),
  }).optional(),
});

// Helper middleware
export function validate<T>(schema: z.ZodSchema<T>, data: unknown):
  { ok: true; data: T } | { ok: false; error: string; details: z.ZodIssue[] } {
  const result = schema.safeParse(data);
  if (result.success) return { ok: true, data: result.data };
  return { ok: false, error: 'invalid_input', details: result.error.issues };
}
```

---

### Migration 0003 — Schema Changes

```sql
-- migrations/0003_redesign.sql
PRAGMA foreign_keys = ON;

-- Unique index cho customer phone (dedupe)
CREATE UNIQUE INDEX IF NOT EXISTS idx_customers_phone_unique
  ON customers(phone);

-- Thêm cột cho price_rules để liên kết scope
ALTER TABLE price_rules ADD COLUMN product_id TEXT REFERENCES products(id);
ALTER TABLE price_rules ADD COLUMN category_id TEXT REFERENCES product_categories(id);

-- Thêm cột cho payments
ALTER TABLE payments ADD COLUMN provider TEXT;           -- 'payos' | 'sepay'
ALTER TABLE payments ADD COLUMN provider_ref TEXT;       -- ref từ provider
ALTER TABLE payments ADD COLUMN signature_verified_at TEXT;

-- Cho phép payments.order_id NULL (orphan payments)
-- SQLite không hỗ trợ ALTER COLUMN, tạo bảng mới
CREATE TABLE IF NOT EXISTS payments_new (
  id TEXT PRIMARY KEY,
  order_id TEXT REFERENCES orders(id),  -- nullable cho orphan
  method TEXT NOT NULL,
  amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  transaction_ref TEXT,
  proof_url TEXT,
  provider TEXT,
  provider_ref TEXT,
  signature_verified_at TEXT,
  paid_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO payments_new SELECT
  id, order_id, method, amount, status, transaction_ref, proof_url,
  NULL, NULL, NULL, paid_at, created_at
FROM payments;

DROP TABLE payments;
ALTER TABLE payments_new RENAME TO payments;

-- Thêm cột orders.reserved_at
ALTER TABLE orders ADD COLUMN reserved_at TEXT;

-- Index cho payment reconciliation
CREATE INDEX IF NOT EXISTS idx_payments_transaction_ref
  ON payments(transaction_ref);
CREATE INDEX IF NOT EXISTS idx_payments_status
  ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_order_id
  ON payments(order_id);
```

---

### Cart — localStorage + Server Re-quote

### Flow

1. **Client (island `CartManager.tsx`)**: Lưu giỏ hàng vào `localStorage` dưới dạng `Array<{ productId, quantity }>`.
2. **Trước khi submit đặt hàng**: Client gọi `POST /api/cart/quote` với danh sách items.
3. **Server**: Kiểm tra stock, tính giá hiện tại, trả về `CartQuote` (subtotal, shippingFee, grandTotal).
4. **Client**: Hiển thị quote cho khách xác nhận.
5. **Submit**: Client gọi `POST /api/orders` — server re-quote lần nữa trong `createOrder` để đảm bảo consistency.

> **Bắt buộc**: Không bao giờ tin giá từ client. Server luôn tính lại.

---

### Status Transition Diagram

```mermaid
stateDiagram-v2
    [*] --> new
    new --> consulting
    new --> pending_confirmation
    new --> cancelled

    consulting --> pending_confirmation
    consulting --> cancelled

    pending_confirmation --> confirmed
    pending_confirmation --> cancelled

    confirmed --> waiting_deposit
    confirmed --> preparing
    confirmed --> cancelled

    waiting_deposit --> preparing
    waiting_deposit --> cancelled

    preparing --> ready_to_ship
    preparing --> cancelled

    ready_to_ship --> shipping

    shipping --> delivered
    shipping --> returned

    delivered --> completed
    delivered --> returned

    completed --> [*]
    cancelled --> [*]
    returned --> [*]
```

---

## Error Handling

### Error Response Format

```typescript
// Mọi API error trả về cùng format
interface ApiError {
  error: string;        // machine-readable code
  message?: string;     // human-readable (tiếng Việt cho public, English cho agent)
  details?: unknown;    // validation details (Zod issues)
}
```

### Error Codes

| Code | HTTP | Mô tả |
|------|------|--------|
| `invalid_input` | 400 | Payload không đúng schema |
| `invalid_status` | 400 | Status không thuộc enum |
| `unauthorized` | 401 | Thiếu/sai auth |
| `csrf_invalid` | 403 | CSRF token không khớp |
| `cors_rejected` | 403 | Origin không trong allowlist |
| `not_found` | 404 | Resource không tồn tại |
| `illegal_status_transition` | 409 | Chuyển trạng thái không hợp lệ |
| `stock_not_enough:{id}` | 409 | Tồn kho không đủ |
| `rate_limited` | 429 | Vượt giới hạn tần suất |
| `admin_disabled` | 503 | ADMIN_TOKEN chưa cấu hình |
| `agent_api_disabled` | 503 | AGENT_API_TOKEN chưa cấu hình |
| `db_unavailable` | 503 | D1 binding không khả dụng |

---

## Testing Strategy

### Framework

- **Vitest** với `@cloudflare/vitest-pool-workers` cho integration test trên D1 local (Miniflare).
- **Fake timers** cho rate limit test.
- **Property-based testing** với `fast-check` cho domain logic.

### Test Organization

| Loại | Thư mục | Chạy trên |
|------|---------|-----------|
| Unit | `tests/unit/` | Node.js (vitest) |
| Integration | `tests/integration/` | Miniflare (vitest-pool-workers) |
| Property | `tests/unit/*.test.ts` (inline) | Node.js (vitest + fast-check) |

### Lệnh chạy

```bash
npm test          # vitest --run (tất cả unit + integration, không watch)
npm run test:unit # vitest --run tests/unit
npm run test:int  # vitest --run tests/integration
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Atomic stock deduction and movement recording

*For any* successful order creation with N items, the system SHALL decrease `products.stock_qty` by exactly the ordered quantity for each item AND create exactly N `inventory_movements` records with `type = 'order_reserved'` and negative quantity matching the ordered amount.

**Validates: Requirements 4.2, 4.3**

### Property 2: Concurrent stock protection (oversell prevention)

*For any* product with `stock_qty = S` and two concurrent order requests each requesting quantity `Q` where `Q <= S < 2*Q`, at most one order SHALL succeed and the other SHALL receive error `stock_not_enough`.

**Validates: Requirements 4.4**

### Property 3: Cancel restores stock (round-trip)

*For any* order that transitions to `cancelled` from a pre-delivered status, the system SHALL restore `products.stock_qty` by exactly the quantities originally reserved AND create `inventory_movements` with `type = 'order_cancelled_release'`.

**Validates: Requirements 4.5**

### Property 4: Delivered does not change stock

*For any* order that transitions to `delivered`, the system SHALL create `inventory_movements` with `type = 'order_fulfilled'` but SHALL NOT modify `products.stock_qty`.

**Validates: Requirements 4.6**

### Property 5: Shipping fee calculation

*For any* cart with `subtotal` value, the shipping fee SHALL be `20000` when `subtotal < 300000` and `0` when `subtotal >= 300000`.

**Validates: Requirements 4.7**

### Property 6: Quote rejects unavailable products

*For any* cart containing a product with `status != 'active'` or `stock_qty < requested_quantity`, the quote SHALL fail with error `stock_not_enough:{productId}` or `product_unavailable:{productId}`.

**Validates: Requirements 4.1**

### Property 7: Order tracking round-trip

*For any* successfully created order, calling `GET /api/orders/track` with the order's `order_code` and `receiver_phone` SHALL return that order's details including status and items.

**Validates: Requirements 3.6**

### Property 8: VietQR memo format and payload completeness

*For any* order with `paymentMethod` in `['bank_deposit', 'bank_full']`, the generated memo SHALL match format `VF{order_code}` (no spaces, no diacritics) AND the VietQR payload SHALL contain non-empty `accountNumber`, `accountName`, `bankBin`, positive `amount`, and `addInfo` equal to the memo.

**Validates: Requirements 5.2, 5.3**

### Property 9: Webhook signature verification

*For any* webhook payload, the system SHALL accept the request (HTTP 200) if and only if the signature computed from the payload and `WEBHOOK_SECRET` matches the provided signature. Invalid signatures SHALL result in HTTP 401.

**Validates: Requirements 5.5**

### Property 10: Webhook reconciliation correctness

*For any* valid webhook event whose memo matches an existing `order_code` with `payments.status = 'pending'`, the system SHALL update `payments.status` to `'paid'` if `amount >= grand_total`, or `'partially_paid'` if `amount >= deposit_amount` but `< grand_total`.

**Validates: Requirements 5.6**

### Property 11: Status transition state machine

*For any* pair of `(currentStatus, targetStatus)` from the `OrderStatus` enum, the transition SHALL succeed if and only if `targetStatus` is in `TRANSITIONS[currentStatus]`. All other transitions SHALL be rejected with HTTP 409 `illegal_status_transition`.

**Validates: Requirements 11.3, 11.4**

### Property 12: Pricing rule priority selection

*For any* product with `product_id` and `category_id`, given a set of active price rules, the system SHALL select the rule with scope `'product'` matching `product_id` if it exists, otherwise `'category'` matching `category_id`, otherwise `'all'`. If no rule matches, defaults apply.

**Validates: Requirements 12.1, 12.2**

### Property 13: Pricing formula correctness

*For any* `cost_price >= 0` and valid rule parameters (`margin_percent`, `handling_fee`, `waste_percent`, `rounding_step > 0`), the calculated `retail_price` SHALL equal `ceil((cost_price * (1 + waste_percent/100) * (1 + margin_percent/100) + handling_fee) / rounding_step) * rounding_step`.

**Validates: Requirements 12.3**

### Property 14: Customer phone normalization idempotence

*For any* phone string, applying `normalizePhone` twice SHALL produce the same result as applying it once (idempotent). Additionally, *for any* two phone strings that differ only in whitespace, dashes, dots, or parentheses, `normalizePhone` SHALL produce the same output.

**Validates: Requirements 10.1**

### Property 15: Customer dedupe — no duplicate phone

*For any* sequence of order creations with the same normalized phone number, the `customers` table SHALL contain at most one record with that phone. Subsequent orders SHALL reuse the existing customer and fill empty fields without creating duplicates.

**Validates: Requirements 10.3, 10.6**

### Property 16: Fail-closed auth in production

*For any* request to Admin_API or Agent_API when `NODE_ENV = 'production'` and the corresponding token environment variable is empty/unconfigured, the system SHALL respond with HTTP 503 regardless of request content or headers.

**Validates: Requirements 7.3, 8.1**

### Property 17: Rate limiter enforcement

*For any* endpoint with rate limit config `{ maxRequests: N, windowSeconds: W }`, the `(N+1)`th request within a W-second window from the same key SHALL receive HTTP 429 with a `Retry-After` header containing a positive integer.

**Validates: Requirements 7.6, 9.3, 9.5**

### Property 18: Input validation rejects control characters

*For any* string containing ASCII control characters (code points 0x00–0x1F, excluding `\n` U+000A and `\t` U+0009) in fields `receiverName`, `shippingAddress`, or `deliveryNote`, the validator SHALL reject the input with error `invalid_input`.

**Validates: Requirements 9.6**

### Property 19: CSRF token validation

*For any* mutation request (POST/PATCH/DELETE) to Admin_API, if the `csrf_token` in the request header/body does not match the token in the session cookie, the system SHALL respond with HTTP 403 `csrf_invalid`.

**Validates: Requirements 6.5**

### Property 20: Audit logger excludes sensitive fields

*For any* object passed to `auditLog` as `before` or `after` that contains keys in `['password_hash', 'token', 'csrf_token', 'secret']`, the serialized JSON stored in `audit_logs` SHALL contain `[REDACTED]` for those keys instead of their actual values.

**Validates: Requirements 13.4**

### Property 21: Product listing pagination bounds

*For any* request to `GET /api/products` with pagination parameters, the response SHALL contain at most 60 items per page, default to 20 items when no page size is specified, and only include products with `status = 'active'`.

**Validates: Requirements 3.2**

