import { Hono } from 'hono'
import { all, first } from '../db/d1'
import { requireDb } from '../db/d1'
import { requireAdmin } from '../lib/admin-auth'
import { createId } from '../lib/id'
import { toMoney } from '../lib/money'
import { listProducts, getProductBySlug, upsertProduct } from '../domain/product-service'
import { createOrder, getOrder, listOrders, quoteCart, trackOrder, updateOrderStatus } from '../domain/order-service'
import type { AppContext } from '../types'

const api = new Hono<AppContext>()

function requireAgent(c: any) {
  const token = c.req.header('authorization')?.replace(/^Bearer\s+/i, '')
  if (c.env.AGENT_API_TOKEN && token !== c.env.AGENT_API_TOKEN) return false
  return true
}

function roundUp(value: number, step: number) {
  return Math.ceil(value / step) * step
}

api.get('/health', (c) => c.json({ ok: true, service: 'vinh-fruit-commerce' }))

api.get('/products', async (c) => {
  const db = requireDb(c)
  const items = await listProducts(db, { q: c.req.query('q'), category: c.req.query('category') })
  return c.json({ items, next: null })
})

api.get('/products/:slug', async (c) => {
  const db = requireDb(c)
  const product = await getProductBySlug(db, c.req.param('slug'))
  return product ? c.json({ product }) : c.json({ error: 'not_found' }, 404)
})

api.get('/promotions/active', async (c) => {
  const db = requireDb(c)
  const now = new Date().toISOString()
  const items = await all(db, `SELECT * FROM promotions WHERE status='active' AND (starts_at IS NULL OR starts_at <= ?) AND (ends_at IS NULL OR ends_at >= ?) ORDER BY starts_at DESC`, now, now)
  return c.json({ items })
})

api.post('/cart/quote', async (c) => {
  try {
    const db = requireDb(c)
    const body = await c.req.json()
    const quote = await quoteCart(db, body.items || [], { paymentMethod: body.paymentMethod, depositAmount: body.depositAmount })
    return c.json({ quote })
  } catch (error) {
    return c.json({ error: error instanceof Error ? error.message : 'quote_failed' }, 400)
  }
})

api.post('/orders', async (c) => {
  try {
    const db = requireDb(c)
    const order = await createOrder(db, await c.req.json())
    return c.json({ ok: true, order }, 201)
  } catch (error) {
    return c.json({ error: error instanceof Error ? error.message : 'order_failed' }, 400)
  }
})

api.get('/orders/track', async (c) => {
  const db = requireDb(c)
  const order = await trackOrder(db, c.req.query('code') || '', c.req.query('phone') || '')
  return order ? c.json({ order }) : c.json({ error: 'not_found' }, 404)
})

api.post('/orders/:code/payment-proof', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json().catch(() => ({}))
  const order = await trackOrder(db, c.req.param('code'), body.phone || '')
  if (!order) return c.json({ error: 'not_found' }, 404)
  if (!body.proofUrl) return c.json({ error: 'missing_proof_url' }, 400)
  const now = new Date().toISOString()
  await db.prepare(`UPDATE payments SET proof_url=?, status='pending', created_at=created_at WHERE order_id=?`).bind(body.proofUrl, order.id).run()
  await db.prepare(`INSERT INTO audit_logs (id, actor_type, action, entity_type, entity_id, after_json, created_at) VALUES (?, 'user', 'payment.proof_submitted', 'order', ?, ?, ?)`).bind(createId('audit'), order.id, JSON.stringify({ proofUrl: body.proofUrl }), now).run()
  return c.json({ ok: true })
})

api.post('/contact-requests', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json().catch(() => ({}))
  if (!body.fullName || !body.phone || !body.message) return c.json({ error: 'missing_contact_fields' }, 400)
  const id = createId('contact')
  const now = new Date().toISOString()
  await db.prepare(`INSERT INTO contact_requests (id, full_name, phone, email, channel, topic, message, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`).bind(
    id, body.fullName, body.phone, body.email || null, body.channel || 'web_form', body.topic || null, body.message, now, now
  ).run()
  return c.json({ ok: true, id }, 201)
})

api.post('/chat/messages', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json().catch(() => ({}))
  const conversationId = body.conversationId || createId('conv')
  const now = new Date().toISOString()
  if (!body.conversationId) {
    await db.prepare(`INSERT INTO conversations (id, channel, external_thread_id, status, created_at) VALUES (?, ?, ?, 'open', ?)`).bind(conversationId, body.channel || 'webchat', body.externalThreadId || null, now).run()
  }
  await db.prepare(`INSERT INTO messages (id, conversation_id, sender_type, content, metadata, created_at) VALUES (?, ?, ?, ?, ?, ?)`).bind(createId('msg'), conversationId, body.senderType || 'customer', body.content || '', JSON.stringify(body.metadata || {}), now).run()
  return c.json({ ok: true, conversationId, reply: 'Cam on anh/chi. Shop se tu van va xac nhan don hang som nhat.' }, 201)
})

api.use('/admin/*', requireAdmin)

api.get('/admin/dashboard', async (c) => {
  const db = requireDb(c)
  const today = new Date().toISOString().slice(0, 10)
  const [ordersToday, revenueToday, pendingOrders, lowStock, contactsNew] = await Promise.all([
    first<any>(db, `SELECT COUNT(*) AS count FROM orders WHERE date(created_at)=?`, today),
    first<any>(db, `SELECT COALESCE(SUM(grand_total),0) AS total FROM orders WHERE date(created_at)=? AND status NOT IN ('cancelled')`, today),
    first<any>(db, `SELECT COUNT(*) AS count FROM orders WHERE status IN ('pending','confirmed','preparing')`),
    all<any>(db, `SELECT id, name, unit, stock_qty, retail_price FROM products WHERE status='active' AND stock_qty <= 5 ORDER BY stock_qty ASC LIMIT 10`),
    first<any>(db, `SELECT COUNT(*) AS count FROM contact_requests WHERE status='new'`),
  ])
  return c.json({
    metrics: {
      ordersToday: ordersToday?.count || 0,
      revenueToday: revenueToday?.total || 0,
      pendingOrders: pendingOrders?.count || 0,
      newContacts: contactsNew?.count || 0,
      lowStockCount: lowStock.length,
    },
    lowStock,
  })
})

api.get('/admin/products', async (c) => {
  const db = requireDb(c)
  const items = await listProducts(db, { includeInactive: true, q: c.req.query('q') })
  return c.json({ items })
})

api.post('/admin/products', async (c) => {
  const db = requireDb(c)
  const product = await upsertProduct(db, await c.req.json())
  return c.json({ ok: true, product }, 201)
})

api.patch('/admin/products/:id', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json()
  const product = await upsertProduct(db, { ...body, id: c.req.param('id') })
  return c.json({ ok: true, product })
})

api.delete('/admin/products/:id', async (c) => {
  const db = requireDb(c)
  const now = new Date().toISOString()
  await db.prepare(`UPDATE products SET status='hidden', updated_at=? WHERE id=?`).bind(now, c.req.param('id')).run()
  await db.prepare(`INSERT INTO audit_logs (id, actor_type, action, entity_type, entity_id, created_at) VALUES (?, 'user', 'product.hidden', 'product', ?, ?)`).bind(createId('audit'), c.req.param('id'), now).run()
  return c.json({ ok: true })
})

api.get('/admin/orders', async (c) => {
  const db = requireDb(c)
  return c.json({ items: await listOrders(db) })
})

api.get('/admin/orders/:id', async (c) => {
  const db = requireDb(c)
  const order = await getOrder(db, c.req.param('id'))
  return order ? c.json({ order }) : c.json({ error: 'not_found' }, 404)
})

api.patch('/admin/orders/:id/status', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json()
  return c.json({ ok: true, order: await updateOrderStatus(db, c.req.param('id'), body.status) })
})

api.patch('/admin/orders/:id/payment', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json().catch(() => ({}))
  const status = body.status || 'paid'
  const now = new Date().toISOString()
  await db.prepare(`UPDATE orders SET payment_status=?, updated_at=? WHERE id=?`).bind(status, now, c.req.param('id')).run()
  await db.prepare(`UPDATE payments SET status=?, paid_at=CASE WHEN ?='paid' THEN ? ELSE paid_at END WHERE order_id=?`).bind(status, status, now, c.req.param('id')).run()
  await db.prepare(`INSERT INTO audit_logs (id, actor_type, action, entity_type, entity_id, after_json, created_at) VALUES (?, 'user', 'payment.status_updated', 'order', ?, ?, ?)`).bind(createId('audit'), c.req.param('id'), JSON.stringify({ status }), now).run()
  return c.json({ ok: true, order: await getOrder(db, c.req.param('id')) })
})

api.get('/admin/shipments', async (c) => {
  const db = requireDb(c)
  const items = await all(db, `SELECT sh.*, o.order_code, o.receiver_name, o.receiver_phone, o.shipping_address, sp.name AS provider_name FROM shipments sh LEFT JOIN orders o ON o.id=sh.order_id LEFT JOIN shipping_providers sp ON sp.id=sh.provider_id ORDER BY sh.created_at DESC LIMIT 100`)
  return c.json({ items })
})

api.post('/admin/shipments', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json()
  if (!body.orderId) return c.json({ error: 'missing_order_id' }, 400)
  const provider = body.providerCode ? await first<any>(db, `SELECT id FROM shipping_providers WHERE code=?`, body.providerCode) : null
  const id = createId('ship')
  const now = new Date().toISOString()
  await db.prepare(`INSERT INTO shipments (id, order_id, provider_id, tracking_code, status, fee, expected_delivery_at, raw_payload, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
    id, body.orderId, provider?.id || body.providerId || null, body.trackingCode || null, body.status || 'pending', toMoney(body.fee || 0), body.expectedDeliveryAt || null, JSON.stringify(body.rawPayload || {}), now
  ).run()
  await db.prepare(`UPDATE orders SET status=?, shipping_fee=?, updated_at=? WHERE id=?`).bind(body.orderStatus || 'shipping', toMoney(body.fee || 0), now, body.orderId).run()
  return c.json({ ok: true, id }, 201)
})

api.get('/admin/inventory', async (c) => {
  const db = requireDb(c)
  const items = await all(db, `SELECT p.id, p.name, p.unit, p.stock_qty, p.status, p.retail_price FROM products p ORDER BY p.stock_qty ASC, p.name ASC`)
  return c.json({ items })
})

api.post('/admin/inventory/movements', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json()
  const quantity = Number(body.quantity || 0)
  if (!body.productId || !body.type || !quantity) return c.json({ error: 'missing_inventory_fields' }, 400)
  const id = createId('move')
  const now = new Date().toISOString()
  await db.prepare(`INSERT INTO inventory_movements (id, product_id, type, quantity, unit_cost, ref_type, ref_id, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
    id, body.productId, body.type, quantity, body.unitCost || null, body.refType || null, body.refId || null, body.notes || null, now
  ).run()
  const delta = ['stock_in', 'return_in', 'order_cancelled_release'].includes(body.type) ? quantity : -Math.abs(quantity)
  await db.prepare(`UPDATE products SET stock_qty = stock_qty + ?, updated_at = ? WHERE id = ?`).bind(delta, now, body.productId).run()
  return c.json({ ok: true, id })
})

api.get('/admin/purchase-prices', async (c) => {
  const db = requireDb(c)
  const items = await all(db, `SELECT l.*, p.name AS product_name, s.name AS supplier_name FROM purchase_price_logs l LEFT JOIN products p ON p.id=l.product_id LEFT JOIN suppliers s ON s.id=l.supplier_id ORDER BY l.effective_date DESC, l.created_at DESC LIMIT 100`)
  return c.json({ items })
})

api.post('/admin/purchase-prices', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json()
  if (!body.productId || !body.costPrice) return c.json({ error: 'missing_price_fields' }, 400)
  const now = new Date().toISOString()
  await db.prepare(`INSERT INTO purchase_price_logs (id, product_id, supplier_id, cost_price, effective_date, source, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`).bind(
    createId('cost'), body.productId, body.supplierId || null, toMoney(body.costPrice), body.effectiveDate || now.slice(0, 10), body.source || 'manual', now
  ).run()
  return c.json({ ok: true })
})

api.post('/admin/pricing/suggest', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json().catch(() => ({}))
  const rule = await first<any>(db, `SELECT * FROM price_rules WHERE is_active=1 ORDER BY rowid LIMIT 1`)
  const product = await first<any>(db, `SELECT * FROM products WHERE id=?`, body.productId)
  if (!product) return c.json({ error: 'product_not_found' }, 404)
  const cost = toMoney(body.costPrice || product.cost_price)
  const waste = Number(rule?.waste_percent || 0)
  const margin = Number(rule?.margin_percent || 30)
  const fee = Number(rule?.handling_fee || 0)
  const step = Number(rule?.rounding_step || 1000)
  const suggestedRetailPrice = roundUp(cost * (1 + waste / 100) * (1 + margin / 100) + fee, step)
  return c.json({ productId: product.id, oldCostPrice: product.cost_price, costPrice: cost, oldRetailPrice: product.retail_price, suggestedRetailPrice, rule })
})

api.post('/admin/pricing/apply', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json()
  if (!body.productId || !body.costPrice || !body.retailPrice) return c.json({ error: 'missing_apply_fields' }, 400)
  const now = new Date().toISOString()
  await db.prepare(`UPDATE products SET cost_price=?, retail_price=?, updated_at=? WHERE id=?`).bind(toMoney(body.costPrice), toMoney(body.retailPrice), now, body.productId).run()
  await db.prepare(`INSERT INTO audit_logs (id, actor_type, action, entity_type, entity_id, after_json, created_at) VALUES (?, 'user', 'pricing.applied', 'product', ?, ?, ?)`).bind(createId('audit'), body.productId, JSON.stringify(body), now).run()
  return c.json({ ok: true })
})

api.get('/admin/promotions', async (c) => {
  const db = requireDb(c)
  return c.json({ items: await all(db, `SELECT * FROM promotions ORDER BY created_at DESC LIMIT 100`) })
})

api.post('/admin/promotions', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json()
  const id = createId('promo')
  await db.prepare(`INSERT INTO promotions (id, name, code, type, value, starts_at, ends_at, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).bind(
    id, body.name, body.code || null, body.type || 'fixed', toMoney(body.value), body.startsAt || null, body.endsAt || null, body.status || 'draft'
  ).run()
  return c.json({ ok: true, id }, 201)
})

api.get('/admin/contact-requests', async (c) => {
  const db = requireDb(c)
  return c.json({ items: await all(db, `SELECT * FROM contact_requests ORDER BY created_at DESC LIMIT 100`) })
})

api.patch('/admin/contact-requests/:id/status', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json()
  const now = new Date().toISOString()
  await db.prepare(`UPDATE contact_requests SET status=?, updated_at=? WHERE id=?`).bind(body.status || 'contacted', now, c.req.param('id')).run()
  await db.prepare(`INSERT INTO audit_logs (id, actor_type, action, entity_type, entity_id, after_json, created_at) VALUES (?, 'user', 'contact.status_updated', 'contact_request', ?, ?, ?)`).bind(createId('audit'), c.req.param('id'), JSON.stringify({ status: body.status }), now).run()
  return c.json({ ok: true })
})

api.get('/admin/conversations', async (c) => {
  const db = requireDb(c)
  const items = await all(db, `SELECT cv.*, (SELECT content FROM messages m WHERE m.conversation_id=cv.id ORDER BY created_at DESC LIMIT 1) AS last_message FROM conversations cv ORDER BY created_at DESC LIMIT 100`)
  return c.json({ items })
})

api.get('/admin/conversations/:id/messages', async (c) => {
  const db = requireDb(c)
  const items = await all(db, `SELECT * FROM messages WHERE conversation_id=? ORDER BY created_at ASC LIMIT 200`, c.req.param('id'))
  return c.json({ items })
})

api.post('/admin/conversations/:id/reply', async (c) => {
  const db = requireDb(c)
  const body = await c.req.json().catch(() => ({}))
  if (!body.content) return c.json({ error: 'missing_content' }, 400)
  const now = new Date().toISOString()
  await db.prepare(`INSERT INTO messages (id, conversation_id, sender_type, content, metadata, created_at) VALUES (?, ?, 'admin', ?, ?, ?)`).bind(createId('msg'), c.req.param('id'), body.content, JSON.stringify({ via: 'admin' }), now).run()
  await db.prepare(`UPDATE conversations SET status='open' WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ ok: true })
})

api.post('/agent/orders', async (c) => {
  if (!requireAgent(c)) return c.json({ error: 'unauthorized' }, 401)
  try {
    const db = requireDb(c)
    const body = await c.req.json()
    const order = await createOrder(db, { ...body, channel: body.channel ? `agent:${body.channel}` : 'agent' })
    return c.json({ ok: true, source: 'agent', order }, 201)
  } catch (error) {
    return c.json({ error: error instanceof Error ? error.message : 'agent_order_failed' }, 400)
  }
})

api.get('/agent/products/today-prices', async (c) => {
  if (!requireAgent(c)) return c.json({ error: 'unauthorized' }, 401)
  const db = requireDb(c)
  const items = await listProducts(db)
  return c.json({ items })
})

api.get('/agent/promotions/active', async (c) => {
  if (!requireAgent(c)) return c.json({ error: 'unauthorized' }, 401)
  const db = requireDb(c)
  const now = new Date().toISOString()
  return c.json({ items: await all(db, `SELECT * FROM promotions WHERE status='active' AND (starts_at IS NULL OR starts_at <= ?) AND (ends_at IS NULL OR ends_at >= ?)`, now, now) })
})

api.post('/agent/messages', async (c) => {
  if (!requireAgent(c)) return c.json({ error: 'unauthorized' }, 401)
  const db = requireDb(c)
  const body = await c.req.json().catch(() => ({}))
  const conversationId = body.conversationId || createId('conv')
  const now = new Date().toISOString()
  if (!body.conversationId) await db.prepare(`INSERT INTO conversations (id, channel, external_thread_id, status, created_at) VALUES (?, ?, ?, 'open', ?)`).bind(conversationId, body.channel || 'agent', body.externalThreadId || null, now).run()
  await db.prepare(`INSERT INTO messages (id, conversation_id, sender_type, content, metadata, created_at) VALUES (?, ?, ?, ?, ?, ?)`).bind(createId('msg'), conversationId, body.senderType || 'agent', body.content || '', JSON.stringify(body.metadata || {}), now).run()
  return c.json({ ok: true, conversationId }, 201)
})

api.post('/agent/social/posts', async (c) => {
  if (!requireAgent(c)) return c.json({ error: 'unauthorized' }, 401)
  const db = requireDb(c)
  const body = await c.req.json().catch(() => ({}))
  const id = createId('post')
  await db.prepare(`INSERT INTO social_posts (id, channel, external_post_id, title, content, status, related_product_id, related_promotion_id, created_by, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'agent', ?)`).bind(
    id, body.channel || 'facebook', body.externalPostId || null, body.title || null, body.content || '', body.status || 'draft', body.productId || null, body.promotionId || null, body.publishedAt || null
  ).run()
  return c.json({ ok: true, id }, 201)
})

export default api
