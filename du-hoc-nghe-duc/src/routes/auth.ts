import { Hono } from 'hono'
import { html } from 'hono/html'
import { buildSessionCookie, clearSessionCookie, sessionMiddleware } from '../auth/session'
import { getUserByEmail } from '../domain/store'
import { getUserByEmailD1 } from '../domain/d1'
import type { AppRole } from '../domain/models'
import type { SessionVariables } from '../auth/session'
import type { Bindings } from '../types'

type AuthEnv = { Bindings: Bindings; Variables: SessionVariables }

type RoleCard = {
  role: AppRole
  title: string
  account: string
  password: string
  href: string
  summary: string
  access: string
}

const roleCards: RoleCard[] = [
  {
    role: 'agency_admin',
    title: 'Admin / Agency',
    account: 'admin',
    password: 'admin123',
    href: '/agency/dashboard',
    summary: 'Quản trị agency, job, lead và phân công đội ngũ.',
    access: 'Lead CRM, jobs, cases, cấu hình agency'
  },
  {
    role: 'platform_admin',
    title: 'Platform Admin',
    account: 'platform@ngheduc.vn',
    password: 'demo123',
    href: '/agency/dashboard',
    summary: 'Theo dõi toàn hệ thống và hỗ trợ nhiều agency.',
    access: 'Tổng quan vận hành, audit, cấu hình nền tảng'
  },
  {
    role: 'counselor',
    title: 'Counselor',
    account: 'counselor@ngheduc.vn',
    password: 'demo123',
    href: '/agency/leads',
    summary: 'Nhận lead mới, gọi tư vấn và cập nhật follow-up.',
    access: 'Lead CRM, ghi chú AI, trạng thái chăm sóc'
  },
  {
    role: 'document_officer',
    title: 'Hồ sơ',
    account: 'docs@ngheduc.vn',
    password: 'demo123',
    href: '/agency/cases',
    summary: 'Quản lý checklist giấy tờ, visa và lịch xuất cảnh.',
    access: 'Case workflow, hồ sơ, note xử lý'
  },
  {
    role: 'candidate',
    title: 'Ứng viên',
    account: 'candidate@demo.vn',
    password: 'demo123',
    href: '/candidate/dashboard',
    summary: 'Theo dõi hồ sơ cá nhân, job đã ứng tuyển và timeline.',
    access: 'Profile, jobs, application của chính mình'
  }
]

const app = new Hono<AuthEnv>()

const authPage = (content: unknown, title = 'Đăng nhập - Nghề Đức') => html`<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      input { color: #0f172a; background: #fff; caret-color: #0f766e; }
      input::placeholder { color: #94a3b8; }
    </style>
  </head>
  <body class="min-h-screen bg-[#06131d] text-slate-950">
    <main class="relative min-h-screen overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(20,184,166,.22),transparent_32%),radial-gradient(circle_at_85%_10%,rgba(251,191,36,.18),transparent_28%),linear-gradient(135deg,#06131d,#092436_58%,#0f2a22)]"></div>
      <div class="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:44px_44px]"></div>
      <div class="relative mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">${content}</div>
    </main>
  </body>
</html>`

app.use('/auth/*', sessionMiddleware)

app.get('/auth', (c) => {
  const message = c.req.query('message')
  const content = html`
    <a href="/" class="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-teal-50 backdrop-blur">← Về website</a>
    <section class="mt-6 grid gap-5 lg:grid-cols-[1.1fr_.9fr] lg:items-stretch">
      <div class="rounded-[2rem] border border-white/10 bg-white/10 p-6 text-white shadow-2xl backdrop-blur sm:p-8">
        <p class="text-xs font-black uppercase tracking-[0.28em] text-amber-300">Phân quyền hệ thống</p>
        <h1 class="mt-3 text-4xl font-black leading-tight sm:text-5xl">Đăng nhập demo theo đúng vai trò</h1>
        <p class="mt-4 max-w-2xl text-base text-slate-200">Trang này chỉ dùng để xem nhanh quyền truy cập. Không có đăng ký role công khai; admin mới được tạo user và phân quyền.</p>
        <div class="mt-6 grid gap-3 sm:grid-cols-3">
          <div class="rounded-2xl bg-white/10 p-4"><strong>Lead</strong><br /><span class="text-sm text-slate-200">Form, chatbot, fanpage, Zalo</span></div>
          <div class="rounded-2xl bg-white/10 p-4"><strong>Case</strong><br /><span class="text-sm text-slate-200">Hồ sơ, visa, xuất cảnh</span></div>
          <div class="rounded-2xl bg-white/10 p-4"><strong>Workspace</strong><br /><span class="text-sm text-slate-200">Đúng quyền từng người</span></div>
        </div>
      </div>

      <form method="post" action="/auth/login" class="rounded-[2rem] border border-teal-100 bg-white p-6 shadow-2xl sm:p-8">
        <span class="inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-black uppercase tracking-wider text-teal-700">Admin mặc định</span>
        <h2 class="mt-4 text-3xl font-black text-slate-950">Đăng nhập nhanh</h2>
        <p class="mt-2 text-sm text-slate-600">Tài khoản: <strong>admin</strong> · Mật khẩu: <strong>admin123</strong></p>
        <input type="hidden" name="role" value="agency_admin" />
        <label class="mt-5 block text-sm font-bold text-slate-800">Tài khoản hoặc email</label>
        <input name="account" value="admin" autocomplete="username" class="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-950 shadow-inner outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-100" />
        <label class="mt-4 block text-sm font-bold text-slate-800">Mật khẩu</label>
        <input type="password" name="password" value="admin123" autocomplete="current-password" class="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-950 shadow-inner outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-100" />
        <button class="mt-5 w-full rounded-2xl bg-teal-700 px-5 py-4 font-black text-white shadow-lg shadow-teal-700/20 hover:bg-teal-800">Đăng nhập admin</button>
      </form>
    </section>

    ${message ? html`<div class="mt-5 rounded-2xl bg-amber-100 px-5 py-4 font-semibold text-amber-900">${message}</div>` : ''}

    <section class="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-5">
      ${roleCards.map((card) => html`
        <article class="rounded-[1.5rem] border border-white/10 bg-white p-4 shadow-xl">
          <div class="rounded-2xl bg-slate-950 p-4 text-white">
            <p class="text-[11px] font-bold uppercase tracking-wider text-teal-200">${card.role}</p>
            <h2 class="mt-1 text-xl font-black">${card.title}</h2>
          </div>
          <p class="mt-3 min-h-12 text-sm font-medium text-slate-700">${card.summary}</p>
          <div class="mt-3 rounded-2xl bg-slate-50 p-3 text-xs text-slate-700"><strong>Được xem:</strong> ${card.access}</div>
          <div class="mt-3 rounded-2xl bg-amber-50 p-3 text-xs text-amber-900"><strong>Demo:</strong><br />${card.account}<br />${card.password}</div>
          <form method="post" action="/auth/login" class="mt-4">
            <input type="hidden" name="role" value="${card.role}" />
            <input type="hidden" name="account" value="${card.account}" />
            <input type="hidden" name="password" value="${card.password}" />
            <button class="w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-black text-white hover:bg-blue-700">Vào vai trò này</button>
          </form>
        </article>`)}
    </section>

    <section class="mt-5 rounded-[1.5rem] border border-white/15 bg-white/10 p-4 text-sm font-medium text-slate-100 backdrop-blur">
      Lead từ form, chatbot AI, fanpage, Zalo và campaign đều đổ về <strong>Lead CRM</strong>. Đăng nhập admin/counselor rồi vào <strong>/agency/leads</strong> để xem thông tin ứng viên và nguồn tracking.
    </section>
  `
  return c.html(authPage(content))
})

app.post('/auth/login', async (c) => {
  const body = await c.req.parseBody()
  const account = String(body.account || body.email || '').trim()
  const password = String(body.password || '').trim()
  const expectedRole = String(body.role || '') as AppRole
  const card = roleCards.find((item) => item.role === expectedRole)
  const email = account === 'admin' ? 'admin@ngheduc.vn' : account
  const validPassword = account === 'admin' ? password === 'admin123' : password === 'demo123'
  const user = c.env.DB ? await getUserByEmailD1(c.env.DB, email) : getUserByEmail(email)
  if (!card || !validPassword || !user || user.role !== expectedRole) {
    return c.redirect('/auth?message=Tài%20khoản,%20mật%20khẩu%20hoặc%20role%20không%20đúng')
  }
  c.header('Set-Cookie', buildSessionCookie(user.id))
  return c.redirect(card.href)
})

app.get('/auth/register', (c) => c.redirect('/auth?message=Chỉ%20admin%20mới%20được%20tạo%20user%20và%20role%20mới'))
app.post('/auth/register', (c) => c.redirect('/auth?message=Chỉ%20admin%20mới%20được%20tạo%20user%20và%20role%20mới'))

app.get('/auth/logout', (c) => {
  c.header('Set-Cookie', clearSessionCookie())
  return c.redirect('/auth?message=Đã%20đăng%20xuất')
})

export default app
