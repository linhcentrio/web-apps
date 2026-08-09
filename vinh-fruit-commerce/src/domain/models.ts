/**
 * Domain models — TypeScript interfaces and type aliases
 * Based on D1 schema: migrations/0001, 0002, 0003
 *
 * Validates: Requirements 1.2
 */

// ─── Type Aliases ────────────────────────────────────────────────────────────

/** 12 trạng thái đơn hàng */
export type OrderStatus =
  | 'new'
  | 'consulting'
  | 'pending_confirmation'
  | 'confirmed'
  | 'waiting_deposit'
  | 'preparing'
  | 'ready_to_ship'
  | 'shipping'
  | 'delivered'
  | 'completed'
  | 'cancelled'
  | 'returned';

/** Trạng thái thanh toán */
export type PaymentStatus =
  | 'unpaid'
  | 'pending'
  | 'partially_paid'
  | 'paid'
  | 'refunded';

/** Loại chuyển động tồn kho */
export type InventoryMovementType =
  | 'stock_in'
  | 'order_reserved'
  | 'order_fulfilled'
  | 'order_cancelled_release'
  | 'waste'
  | 'manual_adjustment'
  | 'return_in';

/** Phương thức thanh toán */
export type PaymentMethod = 'cod' | 'bank_deposit' | 'bank_full';

// ─── Interfaces ──────────────────────────────────────────────────────────────

/** Sản phẩm — bảng `products` */
export interface Product {
  id: string;
  category_id: string | null;
  sku: string | null;
  name: string;
  slug: string;
  unit: string;
  origin: string | null;
  description: string | null;
  image_url: string | null;
  cost_price: number;
  retail_price: number;
  sale_price: number | null;
  stock_qty: number;
  status: string;
  created_at: string;
  updated_at: string;
}

/** Đơn hàng — bảng `orders` */
export interface Order {
  id: string;
  order_code: string;
  customer_id: string | null;
  channel: string;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  subtotal: number;
  discount_total: number;
  shipping_fee: number;
  deposit_amount: number;
  grand_total: number;
  receiver_name: string;
  receiver_phone: string;
  shipping_address: string;
  delivery_note: string | null;
  internal_note: string | null;
  reserved_at: string | null;
  created_at: string;
  updated_at: string;
}

/** Dòng sản phẩm trong đơn — bảng `order_items` */
export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  unit: string;
  quantity: number;
  unit_price: number;
  line_total: number;
}

/** Khách hàng — bảng `customers` */
export interface Customer {
  id: string;
  user_id: string | null;
  full_name: string;
  phone: string;
  email: string | null;
  facebook_id: string | null;
  zalo_id: string | null;
  segment: string;
  total_spent: number;
  points: number;
  notes: string | null;
  created_at: string;
}

/** Thanh toán — bảng `payments` (sau migration 0003, order_id nullable) */
export interface Payment {
  id: string;
  order_id: string | null;
  method: PaymentMethod;
  amount: number;
  status: PaymentStatus;
  transaction_ref: string | null;
  proof_url: string | null;
  provider: string | null;
  provider_ref: string | null;
  signature_verified_at: string | null;
  paid_at: string | null;
  created_at: string;
}

/** Quy tắc giá — bảng `price_rules` (sau migration 0003, có product_id/category_id) */
export interface PriceRule {
  id: string;
  name: string;
  scope: 'all' | 'category' | 'product';
  product_id: string | null;
  category_id: string | null;
  margin_percent: number;
  handling_fee: number;
  waste_percent: number;
  rounding_step: number;
  is_active: number;
}

/** Chuyển động tồn kho — bảng `inventory_movements` */
export interface InventoryMovement {
  id: string;
  product_id: string;
  type: InventoryMovementType;
  quantity: number;
  unit_cost: number | null;
  ref_type: string | null;
  ref_id: string | null;
  notes: string | null;
  created_at: string;
}

/** Nhật ký kiểm toán — bảng `audit_logs` */
export interface AuditLog {
  id: string;
  actor_id: string | null;
  actor_type: 'user' | 'admin' | 'agent' | 'system';
  action: string;
  entity_type: string;
  entity_id: string | null;
  before_json: string | null;
  after_json: string | null;
  created_at: string;
}

// ─── Utility Types (giữ tương thích với code hiện tại) ───────────────────────

/** Item trong giỏ hàng đã được báo giá */
export interface CartQuoteItem {
  productId: string;
  name: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

/** Kết quả báo giá giỏ hàng */
export interface CartQuote {
  items: CartQuoteItem[];
  subtotal: number;
  discountTotal: number;
  shippingFee: number;
  depositAmount: number;
  grandTotal: number;
}
