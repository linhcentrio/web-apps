import { Hono } from 'hono'
import { cors } from 'hono/cors'
import type { AppContext } from './types'
import { renderPage } from './ui/layout'
import apiRoutes from './routes/api'
import adminRoutes from './routes/admin'

const app = new Hono<AppContext>()

app.use('*', async (c, next) => {
  await next()
  c.header('x-content-type-options', 'nosniff')
  c.header('x-frame-options', 'DENY')
  c.header('referrer-policy', 'strict-origin-when-cross-origin')
  c.header('permissions-policy', 'camera=(), microphone=(), geolocation=()')
})

app.use('/api/*', cors())

app.get('/', (c) => c.html(renderPage({
  title: 'Hoa qua tuoi TP Vinh',
  body: `
    <section class="hero">
      <p class="eyebrow">Trai cay tuoi moi ngay tai TP Vinh</p>
      <h1>Dat hoa qua tuoi, gio qua va combo giao nhanh trong ngay.</h1>
      <p class="lead">Xem gia moi, chat tu van, dat COD hoac dat coc chuyen khoan. Admin cap nhat gia theo gia nhap hang ngay.</p>
      <div class="actions"><a href="/products">Xem san pham</a><a href="/checkout">Dat hang nhanh</a><a href="/track">Tra cuu don</a><a href="/contact">Can tu van</a></div>
    </section>
    <script src="/static/app.js"></script>
  `
})))

app.get('/products', (c) => c.html(renderPage({
  title: 'San pham',
  body: `
    <section class="page-head"><h1>San pham</h1><p>Trai cay tuoi, combo gia dinh va gio qua giao nhanh tai TP Vinh.</p></section>
    <section class="toolbar"><input id="productSearch" placeholder="Tim cam, tao, combo..." /><button data-action="reload-products">Tim</button></section>
    <section id="productGrid" class="grid"></section>
    <script src="/static/app.js"></script>
  `
})))

app.get('/products/:slug', (c) => c.html(renderPage({
  title: 'Chi tiet san pham',
  body: `
    <section id="productDetail" class="product-detail" data-slug="${c.req.param('slug')}"></section>
    <script src="/static/app.js"></script>
  `
})))

app.get('/cart', (c) => c.html(renderPage({
  title: 'Gio hang',
  body: `
    <section class="page-head"><h1>Gio hang</h1><p>Chon nhieu san pham, xem tam tinh, roi chuyen sang checkout.</p></section>
    <section id="cartPage" class="panel wide"></section>
    <script src="/static/app.js"></script>
  `
})))

app.get('/checkout', (c) => c.html(renderPage({
  title: 'Dat hang nhanh',
  body: `
    <section class="page-head"><h1>Dat hang nhanh</h1><p>Chon san pham mau, nhap dia chi va thanh toan COD hoac dat coc chuyen khoan.</p></section>
    <form id="checkoutForm" class="panel">
      <label>San pham <select name="productId" id="checkoutProduct"></select></label>
      <label>So luong <input name="quantity" type="number" min="0.1" step="0.1" value="1" /></label>
      <label>Ho ten <input name="receiverName" required /></label>
      <label>So dien thoai <input name="receiverPhone" required /></label>
      <label>Dia chi giao hang <textarea name="shippingAddress" required></textarea></label>
      <label>Thanh toan <select name="paymentMethod"><option value="cod">COD</option><option value="bank_deposit">Dat coc chuyen khoan</option><option value="bank_full">Chuyen khoan du</option></select></label>
      <label>Tien coc <input name="depositAmount" type="number" min="0" step="1000" value="0" /></label>
      <label>Link anh/chung tu chuyen khoan <input name="paymentProofUrl" placeholder="https://..." /></label>
      <label>Ghi chu giao hang <textarea name="deliveryNote"></textarea></label>
      <button type="submit">Tao don hang</button>
    </form>
    <pre id="checkoutResult" class="result"></pre>
    <script src="/static/app.js"></script>
  `
})))

app.get('/order-success', (c) => c.html(renderPage({
  title: 'Dat hang thanh cong',
  body: `
    <section class="page-head"><h1>Dat hang thanh cong</h1><p>Ma don cua anh/chi: <b>${c.req.query('code') || ''}</b>. Shop se xac nhan som.</p></section>
    <div class="actions"><a href="/track">Tra cuu don</a><a href="/products">Mua tiep</a></div>
    <script src="/static/app.js"></script>
  `
})))

app.get('/policy', (c) => c.html(renderPage({
  title: 'Chinh sach ban hang',
  body: `<section class="page-head"><h1>Chinh sach ban hang</h1><p>Giao nhanh trong TP Vinh, doi tra neu trai cay hong/dap do shop, thanh toan COD hoac chuyen khoan. Vui long quay video/kien tra hang khi nhan.</p></section><script src="/static/app.js"></script>`
})))

app.get('/robots.txt', (c) => c.text('User-agent: *\nAllow: /\nSitemap: https://vinh-fruit-commerce.pages.dev/sitemap.xml\n'))
app.get('/sitemap.xml', (c) => c.text(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://vinh-fruit-commerce.pages.dev/</loc></url><url><loc>https://vinh-fruit-commerce.pages.dev/products</loc></url><url><loc>https://vinh-fruit-commerce.pages.dev/cart</loc></url><url><loc>https://vinh-fruit-commerce.pages.dev/contact</loc></url><url><loc>https://vinh-fruit-commerce.pages.dev/policy</loc></url></urlset>`, 200, { 'content-type': 'application/xml' }))

app.get('/track', (c) => c.html(renderPage({
  title: 'Tra cuu don hang',
  body: `
    <section class="page-head"><h1>Tra cuu don hang</h1><p>Nhap ma don va so dien thoai de xem trang thai xu ly/giao hang.</p></section>
    <form id="trackForm" class="panel"><input name="code" placeholder="Ma don VF..." required /><input name="phone" placeholder="So dien thoai" required /><button type="submit">Tra cuu</button></form>
    <pre id="trackResult" class="result"></pre><script src="/static/app.js"></script>
  `
})))

app.get('/contact', (c) => c.html(renderPage({
  title: 'Tu van trai cay',
  body: `
    <section class="page-head"><h1>Can tu van?</h1><p>De lai nhu cau gio qua, trai cay cho gia dinh/cong ty, shop se phan hoi som.</p></section>
    <form id="contactForm" class="panel"><input name="fullName" placeholder="Ho ten" required /><input name="phone" placeholder="So dien thoai" required /><input name="email" placeholder="Email neu co" /><input name="topic" placeholder="Nhu cau: gio qua, tiec, van phong..." /><textarea name="message" placeholder="Noi dung can tu van" required></textarea><button type="submit">Gui yeu cau</button></form>
    <pre id="contactResult" class="result"></pre><script src="/static/app.js"></script>
  `
})))

app.route('/admin', adminRoutes)
app.route('/api', apiRoutes)

export default app
