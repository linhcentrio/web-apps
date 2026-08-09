const vnd = (n) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(Number(n || 0));
const $ = (s) => document.querySelector(s);

async function api(path, options = {}) {
  const res = await fetch(path, { headers: { 'content-type': 'application/json', ...(options.headers || {}) }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

async function loadProducts() {
  const grid = $('#productGrid');
  const selects = ['#checkoutProduct', '#inventoryProduct', '#pricingProduct'].map($).filter(Boolean);
  if (!grid && selects.length === 0) return [];
  const q = $('#productSearch')?.value || '';
  const data = await api(`/api/products${q ? `?q=${encodeURIComponent(q)}` : ''}`);
  if (grid) {
    grid.innerHTML = data.items.map((p) => `
      <article class="card">
        <div class="thumb">${p.image_url ? `<img src="${p.image_url}" alt="${p.name}">` : '🍊'}</div>
        <p class="eyebrow">${p.category_name || p.origin || 'Trai cay'}</p>
        <h2>${p.name}</h2>
        <p>${p.description || ''}</p>
        <strong>${vnd(p.sale_price || p.retail_price)} / ${p.unit}</strong>
        <small>Ton: ${p.stock_qty} ${p.unit}</small>
        <a class="pill" href="/products/${p.slug}">Xem chi tiet</a>
        <button type="button" data-cart-add="${p.id}" data-name="${p.name}" data-price="${p.sale_price || p.retail_price}" data-unit="${p.unit}">Them vao gio</button>
      </article>`).join('') || '<p>Chua co san pham.</p>';
  }
  selects.forEach((select) => select.innerHTML = data.items.map((p) => `<option value="${p.id}" data-cost="${p.cost_price}" data-retail="${p.retail_price}">${p.name} - ${vnd(p.sale_price || p.retail_price)}/${p.unit}</option>`).join(''));
  return data.items;
}

async function loadProductDetail() {
  const root = $('#productDetail');
  if (!root) return;
  const data = await api(`/api/products/${encodeURIComponent(root.dataset.slug)}`);
  const p = data.product;
  root.innerHTML = `
    <article class="detail-card">
      <div class="thumb hero-thumb">${p.image_url ? `<img src="${p.image_url}" alt="${p.name}">` : '🍊'}</div>
      <div><p class="eyebrow">${p.category_name || p.origin || 'Trai cay tuoi'}</p><h1>${p.name}</h1><p class="lead">${p.description || 'San pham tuoi moi ngay, giao nhanh tai TP Vinh.'}</p><strong>${vnd(p.sale_price || p.retail_price)} / ${p.unit}</strong><p>Ton kho: ${p.stock_qty} ${p.unit}</p><div class="actions"><button type="button" data-cart-add="${p.id}" data-name="${p.name}" data-price="${p.sale_price || p.retail_price}" data-unit="${p.unit}">Them vao gio</button><a href="/checkout">Dat hang nhanh</a><a href="/contact">Can tu van</a></div></div>
    </article>`;
}

const CART_KEY = 'vf_cart_items';
const readCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const writeCart = (items) => localStorage.setItem(CART_KEY, JSON.stringify(items));

function addCartItem(product) {
  const items = readCart();
  const found = items.find((x) => x.productId === product.productId);
  if (found) found.quantity += 1;
  else items.push({ ...product, quantity: 1 });
  writeCart(items);
  renderCart();
}

async function renderCart() {
  const root = $('#cartPage');
  if (!root) return;
  const items = readCart();
  if (!items.length) {
    root.innerHTML = '<p>Gio hang dang trong.</p><div class="actions"><a href="/products">Chon san pham</a></div>';
    return;
  }
  const quote = await api('/api/cart/quote', { method: 'POST', body: JSON.stringify({ items: items.map((x) => ({ productId: x.productId, quantity: x.quantity })) }) });
  root.innerHTML = `
    <div class="table-list">${items.map((item, index) => `<div class="row"><b>${item.name}</b><input data-cart-qty="${index}" type="number" min="0.1" step="0.1" value="${item.quantity}" /><span>${item.unit}</span><span>${vnd(item.price)}</span><button type="button" data-cart-remove="${index}">Xoa</button></div>`).join('')}</div>
    <pre class="result">Tam tinh: ${vnd(quote.quote.subtotal)}\nPhi giao hang: ${vnd(quote.quote.shippingFee)}\nTong: ${vnd(quote.quote.grandTotal)}</pre>
    <div class="actions"><a href="/checkout">Checkout</a><button type="button" data-cart-clear="1">Xoa gio</button></div>`;
}

async function submitCheckout(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const body = Object.fromEntries(new FormData(form).entries());
  const cartItems = readCart();
  body.items = cartItems.length ? cartItems.map((x) => ({ productId: x.productId, quantity: x.quantity })) : [{ productId: body.productId, quantity: Number(body.quantity) }];
  body.customer = { fullName: body.receiverName, phone: body.receiverPhone };
  body.depositAmount = Number(body.depositAmount || 0);
  delete body.productId;
  delete body.quantity;
  const result = await api('/api/orders', { method: 'POST', body: JSON.stringify(body) });
  if (cartItems.length) writeCart([]);
  $('#checkoutResult').textContent = `Tao don thanh cong: ${result.order.order_code}\nTong tien: ${vnd(result.order.grand_total)}\nTrang thai: ${result.order.status}`;
  setTimeout(() => { window.location.href = `/order-success?code=${encodeURIComponent(result.order.order_code)}`; }, 600);
}

async function submitTrack(event) {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  const data = await api(`/api/orders/track?code=${encodeURIComponent(body.code)}&phone=${encodeURIComponent(body.phone)}`);
  const payments = (data.order.payments || []).map((p) => `Thanh toan ${p.method}: ${p.status}${p.proof_url ? ` - ${p.proof_url}` : ''}`).join('\n');
  const shipments = (data.order.shipments || []).map((s) => `Giao hang ${s.provider_name || ''}: ${s.status}${s.tracking_code ? ` - ${s.tracking_code}` : ''}`).join('\n');
  $('#trackResult').textContent = `Don ${data.order.order_code}\nTrang thai: ${data.order.status}\nTong: ${vnd(data.order.grand_total)}\nDia chi: ${data.order.shipping_address}\n${payments}\n${shipments}`;
}

async function submitContact(event) {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  const data = await api('/api/contact-requests', { method: 'POST', body: JSON.stringify(body) });
  $('#contactResult').textContent = `Da gui yeu cau tu van. Ma yeu cau: ${data.id}`;
  event.currentTarget.reset();
}

function mountChatWidget() {
  if (document.querySelector('.chat-widget')) return;
  const widget = document.createElement('section');
  widget.className = 'chat-widget';
  widget.innerHTML = `<button type="button" class="chat-toggle">Tu van</button><form class="chat-panel" id="chatWidgetForm"><b>Vinh Fruit tu van</b><textarea name="content" placeholder="Anh/chi can mua gi hom nay?" required></textarea><input name="phone" placeholder="So dien thoai neu muon shop goi lai" /><button type="submit">Gui tin nhan</button><small id="chatStatus"></small></form>`;
  document.body.appendChild(widget);
  widget.querySelector('.chat-toggle')?.addEventListener('click', () => widget.classList.toggle('open'));
  widget.querySelector('#chatWidgetForm')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget).entries());
    const status = widget.querySelector('#chatStatus');
    await api('/api/chat/messages', { method: 'POST', body: JSON.stringify({ channel: 'webchat', senderType: 'customer', content: `${body.content}${body.phone ? `\nPhone: ${body.phone}` : ''}` }) });
    status.textContent = 'Da gui. Shop se phan hoi som.';
    event.currentTarget.reset();
  });
}

async function loadAdminDashboard() {
  const metricsRoot = $('#adminMetrics');
  if (!metricsRoot) return;
  const data = await api('/api/admin/dashboard');
  const m = data.metrics;
  metricsRoot.innerHTML = `
    <article class="metric"><span>Don hom nay</span><b>${m.ordersToday}</b></article>
    <article class="metric"><span>Doanh thu hom nay</span><b>${vnd(m.revenueToday)}</b></article>
    <article class="metric"><span>Don can xu ly</span><b>${m.pendingOrders}</b></article>
    <article class="metric"><span>Lead moi</span><b>${m.newContacts}</b></article>
    <article class="metric"><span>San pham sap het</span><b>${m.lowStockCount}</b></article>`;
  const lowStock = $('#lowStockList');
  if (lowStock) lowStock.innerHTML = data.lowStock.map((p) => `<div class="row"><b>${p.name}</b><span>${p.stock_qty} ${p.unit}</span><span>${vnd(p.retail_price)}</span></div>`).join('') || '<p>Chua co san pham sap het.</p>';
}

async function loadAdminProducts() {
  const root = $('#adminProducts');
  if (!root) return;
  const data = await api('/api/admin/products');
  root.innerHTML = data.items.map((p) => `<div class="row"><b>${p.name}</b><span>${vnd(p.retail_price)}</span><span>${p.stock_qty} ${p.unit}</span><span>${p.status}</span><button type="button" data-product-edit='${JSON.stringify(p).replaceAll("'", '&apos;')}'>Sua</button><button type="button" data-product-hide="${p.id}">An</button></div>`).join('');
}

function fillProductForm(product) {
  const form = $('#adminProductForm');
  if (!form) return;
  for (const [key, value] of Object.entries(product)) {
    const input = form.elements.namedItem(key);
    if (input) input.value = value ?? '';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function submitAdminProduct(event) {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  for (const key of ['retail_price', 'cost_price', 'stock_qty']) body[key] = Number(body[key] || 0);
  const id = body.id;
  delete body.id;
  await api(id ? `/api/admin/products/${id}` : '/api/admin/products', { method: id ? 'PATCH' : 'POST', body: JSON.stringify(body) });
  event.currentTarget.reset();
  await loadAdminProducts();
}

async function loadAdminOrders() {
  const root = $('#adminOrders');
  if (!root) return;
  const data = await api('/api/admin/orders');
  root.innerHTML = data.items.map((o) => `<div class="row"><b><a href="/admin/orders/${o.id}">${o.order_code}</a></b><span>${o.receiver_name}</span><span>${o.receiver_phone}</span><span>${vnd(o.grand_total)}</span><select data-order="${o.id}"><option>${o.status}</option><option>confirmed</option><option>preparing</option><option>shipping</option><option>delivered</option><option>cancelled</option></select></div>`).join('');
  root.querySelectorAll('select[data-order]').forEach((select) => select.addEventListener('change', async (e) => {
    await api(`/api/admin/orders/${e.currentTarget.dataset.order}/status`, { method: 'PATCH', body: JSON.stringify({ status: e.currentTarget.value }) });
    await loadAdminOrders();
  }));
}

async function loadOrderDetail() {
  const root = $('#orderDetail');
  if (!root) return;
  const data = await api(`/api/admin/orders/${root.dataset.orderId}`);
  const o = data.order;
  root.innerHTML = `
    <h2>${o.order_code}</h2><p>${o.receiver_name} - ${o.receiver_phone}</p><p>${o.shipping_address}</p>
    <pre class="result">Trang thai: ${o.status}\nThanh toan: ${o.payment_method}/${o.payment_status}\nTong: ${vnd(o.grand_total)}</pre>
    <div class="actions"><button type="button" data-payment-status="paid" data-order-id="${o.id}">Xac nhan da thanh toan</button><button type="button" data-payment-status="rejected" data-order-id="${o.id}">Tu choi proof</button></div>
    <h3>San pham</h3><div class="table-list">${(o.items || []).map((x) => `<div class="row"><b>${x.product_name}</b><span>${x.quantity} ${x.unit}</span><span>${vnd(x.unit_price)}</span><span>${vnd(x.line_total)}</span></div>`).join('')}</div>
    <h3>Thanh toan</h3><div class="table-list">${(o.payments || []).map((p) => `<div class="row"><b>${p.method}</b><span>${p.status}</span><span>${vnd(p.amount)}</span><a href="${p.proof_url || '#'}" target="_blank">Proof</a></div>`).join('') || '<p>Chua co payment.</p>'}</div>
    <h3>Giao hang</h3><div class="table-list">${(o.shipments || []).map((s) => `<div class="row"><b>${s.provider_name || '-'}</b><span>${s.tracking_code || '-'}</span><span>${s.status}</span><span>${vnd(s.fee)}</span></div>`).join('') || '<p>Chua co van don.</p>'}</div>`;
}

async function loadShipmentOrders() {
  const select = $('#shipmentOrder');
  if (!select) return;
  const data = await api('/api/admin/orders');
  select.innerHTML = data.items.map((o) => `<option value="${o.id}">${o.order_code} - ${o.receiver_name} - ${o.status}</option>`).join('');
}

async function loadShipments() {
  const root = $('#shipmentList');
  if (!root) return;
  const data = await api('/api/admin/shipments');
  root.innerHTML = data.items.map((s) => `<div class="row"><b>${s.order_code}</b><span>${s.provider_name || '-'}</span><span>${s.tracking_code || '-'}</span><span>${s.status}</span><span>${vnd(s.fee)}</span></div>`).join('') || '<p>Chua co van don.</p>';
}

async function submitShipment(event) {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  body.fee = Number(body.fee || 0);
  await api('/api/admin/shipments', { method: 'POST', body: JSON.stringify(body) });
  event.currentTarget.reset();
  await loadShipments();
}

async function loadInventory() {
  const root = $('#inventoryList');
  if (!root) return;
  const data = await api('/api/admin/inventory');
  root.innerHTML = data.items.map((p) => `<div class="row"><b>${p.name}</b><span>${p.stock_qty} ${p.unit}</span><span>${vnd(p.retail_price)}</span><span>${p.status}</span></div>`).join('');
}

async function submitInventory(event) {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  body.quantity = Number(body.quantity || 0);
  body.unitCost = Number(body.unitCost || 0) || null;
  await api('/api/admin/inventory/movements', { method: 'POST', body: JSON.stringify(body) });
  event.currentTarget.reset();
  await loadInventory();
}

async function submitPricing(event) {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  body.costPrice = Number(body.costPrice || 0);
  const suggestion = await api('/api/admin/pricing/suggest', { method: 'POST', body: JSON.stringify(body) });
  $('#pricingResult').textContent = `Gia nhap cu: ${vnd(suggestion.oldCostPrice)}\nGia nhap moi: ${vnd(suggestion.costPrice)}\nGia ban cu: ${vnd(suggestion.oldRetailPrice)}\nGoi y gia ban: ${vnd(suggestion.suggestedRetailPrice)}`;
  if (confirm(`Ap dung gia ban ${vnd(suggestion.suggestedRetailPrice)}?`)) {
    await api('/api/admin/pricing/apply', { method: 'POST', body: JSON.stringify({ productId: body.productId, costPrice: suggestion.costPrice, retailPrice: suggestion.suggestedRetailPrice }) });
    $('#pricingResult').textContent += '\nDa ap dung gia moi.';
  }
}

async function loadPromotions() {
  const root = $('#promotionList');
  if (!root) return;
  const data = await api('/api/admin/promotions');
  root.innerHTML = data.items.map((p) => `<div class="row"><b>${p.name}</b><span>${p.code || '-'}</span><span>${p.type}: ${p.type === 'percent' ? `${p.value}%` : vnd(p.value)}</span><span>${p.status}</span></div>`).join('');
}

async function submitPromotion(event) {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(event.currentTarget).entries());
  body.value = Number(body.value || 0);
  await api('/api/admin/promotions', { method: 'POST', body: JSON.stringify(body) });
  event.currentTarget.reset();
  await loadPromotions();
}

async function loadContacts() {
  const root = $('#contactList');
  if (!root) return;
  const data = await api('/api/admin/contact-requests');
  root.innerHTML = data.items.map((x) => `<div class="row"><b>${x.full_name}</b><span>${x.phone}</span><span>${x.topic || '-'}</span><select data-contact="${x.id}"><option>${x.status}</option><option>contacted</option><option>converted</option><option>lost</option></select><small>${x.message}</small></div>`).join('');
  root.querySelectorAll('select[data-contact]').forEach((select) => select.addEventListener('change', async (e) => {
    await api(`/api/admin/contact-requests/${e.currentTarget.dataset.contact}/status`, { method: 'PATCH', body: JSON.stringify({ status: e.currentTarget.value }) });
    await loadContacts();
  }));
}

async function loadConversations() {
  const root = $('#conversationList');
  if (!root) return;
  const data = await api('/api/admin/conversations');
  root.innerHTML = data.items.map((x) => `<div class="row"><b>${x.channel}</b><span>${x.status}</span><span>${x.last_message || ''}</span><button type="button" data-conversation="${x.id}">Mo</button></div>`).join('') || '<p>Chua co hoi thoai.</p>';
}

async function openConversation(id) {
  const root = $('#conversationDetail');
  if (!root) return;
  const data = await api(`/api/admin/conversations/${id}/messages`);
  root.innerHTML = `<h2>Hoi thoai</h2><div class="table-list">${data.items.map((m) => `<div class="row"><b>${m.sender_type}</b><span>${m.content}</span><small>${m.created_at}</small></div>`).join('')}</div><form id="conversationReplyForm" data-conversation-id="${id}" class="panel"><textarea name="content" placeholder="Nhap phan hoi"></textarea><button type="submit">Gui phan hoi</button></form>`;
  $('#conversationReplyForm')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget).entries());
    await api(`/api/admin/conversations/${id}/reply`, { method: 'POST', body: JSON.stringify(body) });
    await openConversation(id);
  });
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (target?.dataset?.action === 'reload-products') loadProducts().catch(console.error);
  if (target?.dataset?.cartAdd) {
    addCartItem({ productId: target.dataset.cartAdd, name: target.dataset.name, price: Number(target.dataset.price || 0), unit: target.dataset.unit || 'kg' });
    target.textContent = 'Da them';
  }
  if (target?.dataset?.cartRemove) {
    const items = readCart();
    items.splice(Number(target.dataset.cartRemove), 1);
    writeCart(items);
    renderCart().catch(console.error);
  }
  if (target?.dataset?.cartClear) {
    writeCart([]);
    renderCart().catch(console.error);
  }
  if (target?.dataset?.productEdit) fillProductForm(JSON.parse(target.dataset.productEdit.replaceAll('&apos;', "'")));
  if (target?.dataset?.productHide && confirm('An san pham nay?')) {
    api(`/api/admin/products/${target.dataset.productHide}`, { method: 'DELETE' }).then(loadAdminProducts).catch(alert);
  }
  if (target?.dataset?.conversation) openConversation(target.dataset.conversation).catch(alert);
  if (target?.dataset?.paymentStatus && target?.dataset?.orderId) {
    api(`/api/admin/orders/${target.dataset.orderId}/payment`, { method: 'PATCH', body: JSON.stringify({ status: target.dataset.paymentStatus }) }).then(loadOrderDetail).catch(alert);
  }
});
document.addEventListener('change', (event) => {
  const target = event.target;
  if (target?.dataset?.cartQty) {
    const items = readCart();
    const index = Number(target.dataset.cartQty);
    if (items[index]) items[index].quantity = Math.max(0.1, Number(target.value || 1));
    writeCart(items);
    renderCart().catch(console.error);
  }
});
$('#checkoutForm')?.addEventListener('submit', (event) => submitCheckout(event).catch((e) => $('#checkoutResult').textContent = e.message));
$('#trackForm')?.addEventListener('submit', (event) => submitTrack(event).catch((e) => $('#trackResult').textContent = e.message));
$('#contactForm')?.addEventListener('submit', (event) => submitContact(event).catch((e) => $('#contactResult').textContent = e.message));
$('#adminProductForm')?.addEventListener('submit', (event) => submitAdminProduct(event).catch(alert));
$('#inventoryForm')?.addEventListener('submit', (event) => submitInventory(event).catch(alert));
$('#pricingForm')?.addEventListener('submit', (event) => submitPricing(event).catch(alert));
$('#promotionForm')?.addEventListener('submit', (event) => submitPromotion(event).catch(alert));
$('#shipmentForm')?.addEventListener('submit', (event) => submitShipment(event).catch(alert));
mountChatWidget();
loadProducts().catch(console.error);
loadProductDetail().catch(console.error);
renderCart().catch(console.error);
loadAdminDashboard().catch(console.error);
loadAdminProducts().catch(console.error);
loadAdminOrders().catch(console.error);
loadOrderDetail().catch(console.error);
loadShipmentOrders().catch(console.error);
loadShipments().catch(console.error);
loadInventory().catch(console.error);
loadPromotions().catch(console.error);
loadContacts().catch(console.error);
loadConversations().catch(console.error);
