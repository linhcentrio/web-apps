import { all, first } from '../db/d1'
import { createId, generateOrderCode } from '../lib/id'
import { toMoney } from '../lib/money'
import { getProductById } from './product-service'
import type { CartQuote, PaymentMethod } from './models'

type QuoteInputItem = { productId: string; quantity: number }

type CreateOrderInput = {
  channel?: string
  customer?: { fullName?: string; phone?: string; email?: string; facebookId?: string; zaloId?: string }
  items?: QuoteInputItem[]
  receiver?: { name?: string; phone?: string; address?: string }
  receiverName?: string
  receiverPhone?: string
  shippingAddress?: string
  paymentMethod?: PaymentMethod
  depositAmount?: number
  deliveryNote?: string
  internalNote?: string
  paymentProofUrl?: string
}

export async function quoteCart(db: D1Database, items: QuoteInputItem[], options: { paymentMethod?: PaymentMethod; depositAmount?: number } = {}): Promise<CartQuote> {
  const quoteItems = []
  for (const item of items || []) {
    const quantity = Number(item.quantity)
    if (!item.productId || !Number.isFinite(quantity) || quantity <= 0) continue
    const product = await getProductById(db, item.productId)
    if (!product || product.status !== 'active') throw new Error(`product_unavailable:${item.productId}`)
    if (product.stock_qty < quantity) throw new Error(`stock_not_enough:${product.name}`)
    const unitPrice = product.sale_price ?? product.retail_price
    quoteItems.push({ productId: product.id, name: product.name, unit: product.unit, quantity, unitPrice, lineTotal: Math.round(unitPrice * quantity) })
  }
  const subtotal = quoteItems.reduce((sum, item) => sum + item.lineTotal, 0)
  const shippingFee = subtotal >= 300000 || subtotal === 0 ? 0 : 20000
  const depositAmount = options.paymentMethod === 'bank_deposit' ? Math.min(toMoney(options.depositAmount), subtotal + shippingFee) : 0
  return { items: quoteItems, subtotal, discountTotal: 0, shippingFee, depositAmount, grandTotal: subtotal + shippingFee }
}

export async function createOrder(db: D1Database, input: CreateOrderInput) {
  const items = input.items || []
  const paymentMethod = input.paymentMethod || 'cod'
  const quote = await quoteCart(db, items, { paymentMethod, depositAmount: input.depositAmount })
  if (!quote.items.length) throw new Error('empty_order')

  const receiverName = input.receiver?.name || input.receiverName || input.customer?.fullName || ''
  const receiverPhone = input.receiver?.phone || input.receiverPhone || input.customer?.phone || ''
  const shippingAddress = input.receiver?.address || input.shippingAddress || ''
  if (!receiverName || !receiverPhone || !shippingAddress) throw new Error('missing_receiver')

  const now = new Date().toISOString()
  const customerId = createId('cus')
  await db.prepare(`INSERT INTO customers (id, full_name, phone, email, facebook_id, zalo_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`).bind(
    customerId, input.customer?.fullName || receiverName, input.customer?.phone || receiverPhone, input.customer?.email || null,
    input.customer?.facebookId || null, input.customer?.zaloId || null, now
  ).run()

  const orderId = createId('ord')
  const paymentStatus = paymentMethod === 'cod' ? 'unpaid' : (quote.depositAmount > 0 ? 'pending' : 'unpaid')
  await db.prepare(`INSERT INTO orders (id, order_code, customer_id, channel, status, payment_method, payment_status, subtotal, discount_total, shipping_fee, deposit_amount, grand_total, receiver_name, receiver_phone, shipping_address, delivery_note, internal_note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
    orderId, generateOrderCode(), customerId, input.channel || 'web', 'new', paymentMethod, paymentStatus, quote.subtotal, quote.discountTotal,
    quote.shippingFee, quote.depositAmount, quote.grandTotal, receiverName, receiverPhone, shippingAddress, input.deliveryNote || null,
    input.internalNote || null, now, now
  ).run()

  for (const item of quote.items) {
    await db.prepare(`INSERT INTO order_items (id, order_id, product_id, product_name, unit, quantity, unit_price, line_total) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).bind(
      createId('item'), orderId, item.productId, item.name, item.unit, item.quantity, item.unitPrice, item.lineTotal
    ).run()
  }

  if (paymentMethod !== 'cod') {
    await db.prepare(`INSERT INTO payments (id, order_id, method, amount, status, proof_url, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`).bind(
      createId('pay'), orderId, paymentMethod, quote.depositAmount || quote.grandTotal, 'pending', input.paymentProofUrl || null, now
    ).run()
  }

  await db.prepare(`INSERT INTO audit_logs (id, actor_type, action, entity_type, entity_id, after_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`).bind(
    createId('audit'), input.channel?.startsWith('agent') ? 'agent' : 'user', 'order.created', 'order', orderId, JSON.stringify({ quote, channel: input.channel || 'web' }), now
  ).run()

  return getOrder(db, orderId)
}

export async function listOrders(db: D1Database) {
  return all(db, `SELECT o.*, c.full_name AS customer_name, c.phone AS customer_phone FROM orders o LEFT JOIN customers c ON c.id=o.customer_id ORDER BY o.created_at DESC LIMIT 100`)
}

export async function getOrder(db: D1Database, id: string) {
  const order = await first<any>(db, `SELECT * FROM orders WHERE id=? OR order_code=? LIMIT 1`, id, id)
  if (!order) return null
  const items = await all(db, `SELECT * FROM order_items WHERE order_id=?`, order.id)
  const payments = await all(db, `SELECT * FROM payments WHERE order_id=? ORDER BY created_at DESC`, order.id)
  const shipments = await all(db, `SELECT sh.*, sp.name AS provider_name FROM shipments sh LEFT JOIN shipping_providers sp ON sp.id=sh.provider_id WHERE sh.order_id=? ORDER BY sh.created_at DESC`, order.id)
  return { ...order, items, payments, shipments }
}

export async function trackOrder(db: D1Database, code: string, phone: string) {
  const order = await first<any>(db, `SELECT id FROM orders WHERE order_code=? AND receiver_phone=? LIMIT 1`, code, phone)
  return order ? getOrder(db, order.id) : null
}

export async function updateOrderStatus(db: D1Database, id: string, status: string) {
  const now = new Date().toISOString()
  await db.prepare(`UPDATE orders SET status=?, updated_at=? WHERE id=?`).bind(status, now, id).run()
  await db.prepare(`INSERT INTO audit_logs (id, actor_type, action, entity_type, entity_id, after_json, created_at) VALUES (?, 'user', 'order.status_updated', 'order', ?, ?, ?)`).bind(createId('audit'), id, JSON.stringify({ status }), now).run()
  return getOrder(db, id)
}
