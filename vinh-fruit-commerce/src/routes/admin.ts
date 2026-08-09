import { Hono } from 'hono'
import type { AppContext } from '../types'
import { renderPage } from '../ui/layout'
import { adminCookie, clearAdminCookie, isAdminAuthenticated, requireAdmin } from '../lib/admin-auth'

const admin = new Hono<AppContext>()

admin.get('/login', (c) => {
  if (isAdminAuthenticated(c)) return c.redirect('/admin')
  return c.html(renderPage({
    title: 'Admin Login',
    body: `
      <section class="page-head"><h1>Dang nhap admin</h1><p>Nhap admin token hoac dung Cloudflare Access neu da cau hinh.</p></section>
      <form method="post" action="/admin/login" class="panel narrow"><input name="token" type="password" placeholder="Admin token" autocomplete="current-password" required /><button type="submit">Dang nhap</button></form>
    `
  }), 401)
})

admin.post('/login', async (c) => {
  const body = await c.req.parseBody()
  const token = String(body.token || '')
  if (c.env.ADMIN_TOKEN && token === c.env.ADMIN_TOKEN) {
    c.header('set-cookie', adminCookie(token))
    return c.redirect('/admin')
  }
  return c.html(renderPage({ title: 'Admin Login', body: '<section class="page-head"><h1>Token khong dung</h1><p>Vui long thu lai.</p></section><a href="/admin/login">Quay lai dang nhap</a>' }), 401)
})

admin.get('/logout', (c) => {
  c.header('set-cookie', clearAdminCookie())
  return c.redirect('/admin/login')
})

admin.use('*', requireAdmin)

admin.get('/', (c) => c.html(renderPage({
  title: 'Admin',
  body: `
    <section class="page-head"><h1>Admin Dashboard</h1><p>Quan ly san pham, don hang, ton kho, gia nhap va khuyen mai.</p></section>
    <section id="adminMetrics" class="metric-grid"></section>
    <section class="panel"><h2>Ton kho thap</h2><div id="lowStockList" class="table-list"></div></section>
    <div class="actions"><a href="/admin/products">San pham</a><a href="/admin/orders">Don hang</a><a href="/admin/inventory">Ton kho</a><a href="/admin/pricing">Gia ban</a><a href="/admin/promotions">Khuyen mai</a><a href="/admin/shipments">Giao hang</a><a href="/admin/contacts">Tu van</a><a href="/admin/conversations">Inbox</a><a href="/admin/logout">Dang xuat</a></div>
    <script src="/static/app.js"></script>
  `
})))

admin.get('/products', (c) => c.html(renderPage({
  title: 'Admin San pham',
  body: `
    <section class="page-head"><h1>San pham</h1><p>Tao/sua san pham, gia ban, ton kho va trang thai.</p></section>
    <form id="adminProductForm" class="panel">
      <input name="id" type="hidden" />
      <input name="name" placeholder="Ten san pham" required />
      <input name="slug" placeholder="slug-san-pham" required />
      <input name="sku" placeholder="SKU" />
      <input name="unit" placeholder="kg / hop / combo" value="kg" />
      <input name="origin" placeholder="Xuat xu" />
      <input name="retail_price" type="number" placeholder="Gia ban" required />
      <input name="cost_price" type="number" placeholder="Gia nhap" />
      <input name="stock_qty" type="number" step="0.1" placeholder="Ton kho" />
      <select name="status"><option value="active">active</option><option value="draft">draft</option><option value="out_of_stock">out_of_stock</option><option value="hidden">hidden</option></select>
      <textarea name="description" placeholder="Mo ta"></textarea>
      <button type="submit">Luu san pham</button>
    </form>
    <section id="adminProducts" class="table-list"></section>
    <script src="/static/app.js"></script>
  `
})))

admin.get('/orders', (c) => c.html(renderPage({
  title: 'Admin Don hang',
  body: `
    <section class="page-head"><h1>Don hang</h1><p>Theo doi va cap nhat trang thai don hang.</p></section>
    <section id="adminOrders" class="table-list"></section>
    <script src="/static/app.js"></script>
  `
})))

admin.get('/orders/:id', (c) => c.html(renderPage({
  title: 'Chi tiet don hang',
  body: `
    <section class="page-head"><h1>Chi tiet don hang</h1><p>Xem items, thanh toan, giao hang va cap nhat trang thai.</p></section>
    <section id="orderDetail" class="panel wide" data-order-id="${c.req.param('id')}"></section>
    <script src="/static/app.js"></script>
  `
})))

admin.get('/inventory', (c) => c.html(renderPage({
  title: 'Admin Ton kho',
  body: `
    <section class="page-head"><h1>Ton kho</h1><p>Nhap/xuat/dieu chinh ton kho theo san pham.</p></section>
    <form id="inventoryForm" class="panel"><select name="productId" id="inventoryProduct"></select><select name="type"><option value="stock_in">Nhap kho</option><option value="waste">Hao hut/hong</option><option value="manual_adjustment">Dieu chinh giam</option><option value="return_in">Hang tra ve</option></select><input name="quantity" type="number" step="0.1" placeholder="So luong" required /><input name="unitCost" type="number" placeholder="Gia nhap neu co" /><textarea name="notes" placeholder="Ghi chu"></textarea><button type="submit">Ghi nhan ton kho</button></form>
    <section id="inventoryList" class="table-list"></section><script src="/static/app.js"></script>
  `
})))

admin.get('/pricing', (c) => c.html(renderPage({
  title: 'Admin Gia ban',
  body: `
    <section class="page-head"><h1>Cap nhat gia ban</h1><p>Nhap gia moi tu moi si, he thong goi y gia ban le theo rule.</p></section>
    <form id="pricingForm" class="panel"><select name="productId" id="pricingProduct"></select><input name="costPrice" type="number" placeholder="Gia nhap moi" required /><button type="submit">Goi y gia ban</button></form>
    <pre id="pricingResult" class="result"></pre><script src="/static/app.js"></script>
  `
})))

admin.get('/promotions', (c) => c.html(renderPage({
  title: 'Admin Khuyen mai',
  body: `
    <section class="page-head"><h1>Khuyen mai</h1><p>Tao voucher, freeship, giam gia de web/chatbot/agent su dung.</p></section>
    <form id="promotionForm" class="panel"><input name="name" placeholder="Ten khuyen mai" required /><input name="code" placeholder="Ma voucher" /><select name="type"><option value="fixed">Giam tien</option><option value="percent">Giam %</option><option value="freeship">Freeship</option></select><input name="value" type="number" placeholder="Gia tri" /><select name="status"><option value="active">active</option><option value="draft">draft</option></select><button type="submit">Tao khuyen mai</button></form>
    <section id="promotionList" class="table-list"></section><script src="/static/app.js"></script>
  `
})))

admin.get('/shipments', (c) => c.html(renderPage({
  title: 'Admin Giao hang',
  body: `
    <section class="page-head"><h1>Giao hang</h1><p>Tao van don noi bo/doi tac va theo doi trang thai giao hang.</p></section>
    <form id="shipmentForm" class="panel"><select name="orderId" id="shipmentOrder"></select><input name="trackingCode" placeholder="Ma van don" /><input name="providerCode" placeholder="Provider code: internal/local_shipper" value="internal" /><input name="fee" type="number" placeholder="Phi ship" /><select name="status"><option value="pending">pending</option><option value="assigned">assigned</option><option value="shipping">shipping</option><option value="delivered">delivered</option></select><button type="submit">Tao van don</button></form>
    <section id="shipmentList" class="table-list"></section><script src="/static/app.js"></script>
  `
})))

admin.get('/contacts', (c) => c.html(renderPage({
  title: 'Admin Tu van',
  body: `<section class="page-head"><h1>Yeu cau tu van</h1><p>Lead tu form web/chat se ve day.</p></section><section id="contactList" class="table-list"></section><script src="/static/app.js"></script>`
})))

admin.get('/conversations', (c) => c.html(renderPage({
  title: 'Admin Inbox',
  body: `<section class="page-head"><h1>Inbox</h1><p>Hoi thoai webchat/Facebook/Zalo se ve day de admin phan hoi.</p></section><section id="conversationList" class="table-list"></section><section id="conversationDetail" class="panel wide"></section><script src="/static/app.js"></script>`
})))

export default admin
