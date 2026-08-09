const base = process.env.BASE_URL || 'https://vinh-fruit-commerce.pages.dev';
const adminToken = process.env.ADMIN_TOKEN;
const agentToken = process.env.AGENT_API_TOKEN;
if (!adminToken) throw new Error('ADMIN_TOKEN is required');
if (!agentToken) throw new Error('AGENT_API_TOKEN is required');

const stamp = Date.now().toString(36);
const adminHeaders = { authorization: `Bearer ${adminToken}` };
const agentHeaders = { authorization: `Bearer ${agentToken}` };
const results = [];

async function req(path, options = {}) {
  const res = await fetch(`${base}${path}`, {
    ...options,
    headers: { 'content-type': 'application/json', ...(options.headers || {}) },
  });
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = { text }; }
  if (!res.ok) throw new Error(`${path} ${res.status}: ${text.slice(0, 240)}`);
  return data;
}

async function step(name, fn) {
  const started = Date.now();
  const data = await fn();
  results.push({ name, ok: true, ms: Date.now() - started });
  return data;
}

const product = await step('admin creates product', async () => {
  const body = {
    name: `E2E Nho xanh ${stamp}`,
    slug: `e2e-nho-xanh-${stamp}`,
    sku: `E2E-${stamp}`,
    unit: 'kg',
    origin: 'E2E Farm',
    description: 'San pham tao boi E2E test',
    retail_price: 88000,
    cost_price: 52000,
    stock_qty: 12,
    status: 'active',
  };
  const res = await req('/api/admin/products', { method: 'POST', headers: adminHeaders, body: JSON.stringify(body) });
  if (!res.product?.id) throw new Error('product id missing');
  return res.product;
});

await step('admin updates product price/stock', async () => {
  const res = await req(`/api/admin/products/${product.id}`, {
    method: 'PATCH',
    headers: adminHeaders,
    body: JSON.stringify({ ...product, retail_price: 90000, stock_qty: 15, status: 'active' }),
  });
  if (res.product?.retail_price !== 90000) throw new Error('product update did not persist');
  return res;
});

await step('customer finds product and gets cart quote', async () => {
  const list = await req(`/api/products?q=${encodeURIComponent(product.name)}`);
  if (!list.items.some((x) => x.id === product.id)) throw new Error('product not visible publicly');
  const quote = await req('/api/cart/quote', { method: 'POST', body: JSON.stringify({ items: [{ productId: product.id, quantity: 2 }] }) });
  if (quote.quote.grandTotal < 180000) throw new Error('quote total unexpected');
  return quote;
});

const customerOrder = await step('customer checks out order with payment proof', async () => {
  const res = await req('/api/orders', {
    method: 'POST',
    body: JSON.stringify({
      channel: 'e2e:web',
      customer: { fullName: `Khach E2E ${stamp}`, phone: '0900001001', email: `e2e-${stamp}@example.com` },
      receiverName: `Khach E2E ${stamp}`,
      receiverPhone: '0900001001',
      shippingAddress: 'So 1 Le Loi, TP Vinh',
      paymentMethod: 'bank_deposit',
      depositAmount: 50000,
      paymentProofUrl: 'https://example.com/e2e-proof.jpg',
      deliveryNote: 'Giao sau 17h',
      items: [{ productId: product.id, quantity: 2 }],
    }),
  });
  if (!res.order?.order_code) throw new Error('customer order missing code');
  return res.order;
});

await step('customer tracks order timeline', async () => {
  const tracked = await req(`/api/orders/track?code=${encodeURIComponent(customerOrder.order_code)}&phone=0900001001`);
  if (!tracked.order?.payments?.length) throw new Error('tracked order missing payments');
  return tracked;
});

await step('admin confirms order and payment', async () => {
  await req(`/api/admin/orders/${customerOrder.id}/status`, { method: 'PATCH', headers: adminHeaders, body: JSON.stringify({ status: 'confirmed' }) });
  const paid = await req(`/api/admin/orders/${customerOrder.id}/payment`, { method: 'PATCH', headers: adminHeaders, body: JSON.stringify({ status: 'paid' }) });
  if (paid.order.payment_status !== 'paid') throw new Error('payment not paid');
  return paid;
});

await step('admin creates shipment for customer order', async () => {
  const shipment = await req('/api/admin/shipments', {
    method: 'POST',
    headers: adminHeaders,
    body: JSON.stringify({ orderId: customerOrder.id, providerCode: 'internal', trackingCode: `E2E-SHIP-${stamp}`, fee: 15000, status: 'assigned' }),
  });
  if (!shipment.id) throw new Error('shipment id missing');
  return shipment;
});

const conversation = await step('agent ingests consultation message', async () => {
  const res = await req('/api/agent/messages', {
    method: 'POST',
    headers: agentHeaders,
    body: JSON.stringify({ channel: 'facebook', externalThreadId: `e2e-thread-${stamp}`, senderType: 'customer', content: 'Toi muon mua gio trai cay cho cong ty, tu van giup toi' }),
  });
  if (!res.conversationId) throw new Error('conversation missing');
  return res;
});

await step('admin/agent replies consultation', async () => {
  const res = await req(`/api/admin/conversations/${conversation.conversationId}/reply`, {
    method: 'POST',
    headers: adminHeaders,
    body: JSON.stringify({ content: 'Shop goi y combo trai cay tuoi 2kg, giao trong TP Vinh hom nay.' }),
  });
  if (!res.ok) throw new Error('reply failed');
  return res;
});

const agentOrder = await step('agent closes consultation into order', async () => {
  const res = await req('/api/agent/orders', {
    method: 'POST',
    headers: agentHeaders,
    body: JSON.stringify({
      channel: 'facebook-e2e',
      customer: { fullName: `Lead Agent ${stamp}`, phone: '0900001002' },
      receiverName: `Lead Agent ${stamp}`,
      receiverPhone: '0900001002',
      shippingAddress: 'Cong ty E2E, TP Vinh',
      paymentMethod: 'cod',
      deliveryNote: `Chot tu conversation ${conversation.conversationId}`,
      items: [{ productId: product.id, quantity: 1 }],
    }),
  });
  if (!res.order?.order_code) throw new Error('agent order missing code');
  return res.order;
});

await step('agent drafts social post for product', async () => {
  const res = await req('/api/agent/social/posts', {
    method: 'POST',
    headers: agentHeaders,
    body: JSON.stringify({ channel: 'facebook', title: `E2E post ${stamp}`, content: `Hom nay co ${product.name}, gia tot, giao TP Vinh.`, status: 'draft', productId: product.id }),
  });
  if (!res.id) throw new Error('social post id missing');
  return res;
});

await step('admin hides E2E product after test', async () => {
  const res = await req(`/api/admin/products/${product.id}`, { method: 'DELETE', headers: adminHeaders });
  if (!res.ok) throw new Error('hide product failed');
  return res;
});

console.log(JSON.stringify({ ok: true, base, stamp, productId: product.id, customerOrder: customerOrder.order_code, agentOrder: agentOrder.order_code, steps: results }, null, 2));
