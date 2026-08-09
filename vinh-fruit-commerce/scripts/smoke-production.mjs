const base = process.env.BASE_URL || 'https://vinh-fruit-commerce.pages.dev';
const adminToken = process.env.ADMIN_TOKEN;
const agentToken = process.env.AGENT_API_TOKEN;

async function req(path, options = {}) {
  const res = await fetch(`${base}${path}`, {
    ...options,
    headers: { 'content-type': 'application/json', ...(options.headers || {}) },
  });
  const body = await res.text();
  let data = {};
  try { data = body ? JSON.parse(body) : {}; } catch { data = { body }; }
  if (!res.ok) throw new Error(`${path} ${res.status}: ${body.slice(0, 180)}`);
  return data;
}

const health = await req('/api/health');
if (!health.ok) throw new Error('health failed');

const products = await req('/api/products');
if (!products.items?.length) throw new Error('no products');

const product = products.items[0];
const quote = await req('/api/cart/quote', { method: 'POST', body: JSON.stringify({ items: [{ productId: product.id, quantity: 1 }] }) });
if (!quote.quote?.grandTotal) throw new Error('quote failed');

const chat = await req('/api/chat/messages', { method: 'POST', body: JSON.stringify({ channel: 'smoke', senderType: 'customer', content: 'smoke test' }) });
if (!chat.ok) throw new Error('chat failed');

const orderRes = await req('/api/orders', {
  method: 'POST',
  body: JSON.stringify({
    channel: 'smoke',
    customer: { fullName: 'Smoke Buyer', phone: '0900000001' },
    receiverName: 'Smoke Buyer',
    receiverPhone: '0900000001',
    shippingAddress: 'TP Vinh smoke test',
    paymentMethod: 'bank_full',
    paymentProofUrl: 'https://example.com/proof.jpg',
    items: [{ productId: product.id, quantity: 1 }],
  }),
});
if (!orderRes.ok || !orderRes.order?.order_code) throw new Error('order create failed');

const tracked = await req(`/api/orders/track?code=${encodeURIComponent(orderRes.order.order_code)}&phone=0900000001`);
if (!tracked.order?.payments) throw new Error('track payments failed');

await req(`/api/orders/${encodeURIComponent(orderRes.order.order_code)}/payment-proof`, {
  method: 'POST',
  body: JSON.stringify({ phone: '0900000001', proofUrl: 'https://example.com/proof-2.jpg' }),
});

if (adminToken) {
  const auth = { authorization: `Bearer ${adminToken}` };
  const dashboard = await req('/api/admin/dashboard', { headers: auth });
  if (!dashboard.metrics) throw new Error('admin dashboard failed');
  await req(`/api/admin/orders/${orderRes.order.id}/payment`, { method: 'PATCH', headers: auth, body: JSON.stringify({ status: 'paid' }) });
  const shipment = await req('/api/admin/shipments', { method: 'POST', headers: auth, body: JSON.stringify({ orderId: orderRes.order.id, providerCode: 'internal', trackingCode: `SMOKE-${Date.now()}`, fee: 15000, status: 'assigned' }) });
  if (!shipment.ok) throw new Error('shipment failed');
  const conversations = await req('/api/admin/conversations', { headers: auth });
  if (!Array.isArray(conversations.items)) throw new Error('conversations failed');
  if (chat.conversationId) await req(`/api/admin/conversations/${chat.conversationId}/reply`, { method: 'POST', headers: auth, body: JSON.stringify({ content: 'Smoke reply' }) });
}

if (agentToken) {
  const prices = await req('/api/agent/products/today-prices', { headers: { authorization: `Bearer ${agentToken}` } });
  if (!prices.items?.length) throw new Error('agent prices failed');
}

console.log(JSON.stringify({ ok: true, base, products: products.items.length, quoteTotal: quote.quote.grandTotal, order: orderRes.order.order_code }));
