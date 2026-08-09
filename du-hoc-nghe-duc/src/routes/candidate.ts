import { Hono } from 'hono'
import { html } from 'hono/html'
import { buildSessionCookie, clearSessionCookie, getPrincipal, requireRole, sessionMiddleware } from '../auth/session'
import { createApplication, getCandidateByUserId, getCandidateTimeline, getUserByEmail, listApplications, listCandidateDocuments, listJobs, upsertCandidateDocument, upsertCandidateProfile } from '../domain/store'
import { createApplicationD1, getCandidateByUserIdD1, getUserByEmailD1, listApplicationsD1, listCandidateDocumentsD1, listJobsD1, upsertCandidateDocumentD1, upsertCandidateProfileD1 } from '../domain/d1'
import { storeCandidateDocumentFile } from '../helpers/documentStorage'
import type { SessionVariables } from '../auth/session'
import type { Bindings } from '../types'

const app = new Hono<{ Bindings: Bindings; Variables: SessionVariables }>()

const esc = (value: unknown) => String(value ?? '').replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char] || char))
const page = (title: string, content: string) => html`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>${title}</title><script src="https://cdn.tailwindcss.com"></script><style>input,select,textarea{color:#0f172a;background:#fff}input::placeholder,textarea::placeholder{color:#94a3b8}</style></head><body class="bg-stone-50 text-slate-900"><main class="mx-auto max-w-6xl px-4 py-8"><nav class="mb-8 flex flex-wrap items-center justify-between gap-3"><a href="/" class="text-lg font-black">Nghề Đức Candidate</a><div class="flex gap-2 text-sm"><a class="rounded-full border px-4 py-2" href="/">Trang chủ</a><a class="rounded-full border px-4 py-2" href="/candidate/dashboard">Dashboard</a><a class="rounded-full border px-4 py-2" href="/candidate/jobs">Jobs</a><a class="rounded-full border px-4 py-2" href="/candidate/profile">Hồ sơ</a><a class="rounded-full border px-4 py-2" href="/candidate/documents">Giấy tờ</a><a class="rounded-full bg-slate-900 px-4 py-2 text-white" href="/candidate/auth/logout">Logout</a></div></nav>${html([content] as unknown as TemplateStringsArray)}</main></body></html>`

app.use('/candidate/*', sessionMiddleware)

app.get('/candidate/auth/login', (c) => c.html(page('Đăng nhập ứng viên', `<section class="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-sm border"><h1 class="text-3xl font-black">Đăng nhập ứng viên</h1><p class="mt-2 text-slate-600">Demo account: candidate@demo.vn</p><form method="post" class="mt-6 space-y-4"><input type="email" name="email" value="candidate@demo.vn" class="w-full rounded-2xl border px-4 py-3" /><button class="rounded-2xl bg-emerald-600 px-5 py-3 font-bold text-white">Vào cổng ứng viên</button></form></section>`)))

app.post('/candidate/auth/login', async (c) => {
  const body = await c.req.parseBody()
  const email = String(body.email || '').trim()
  const user = c.env.DB ? await getUserByEmailD1(c.env.DB, email) : getUserByEmail(email)
  if (!user || user.role !== 'candidate') return c.redirect('/candidate/auth/login')
  c.header('Set-Cookie', buildSessionCookie(user.id))
  return c.redirect('/candidate/dashboard')
})

app.get('/candidate/auth/logout', (c) => {
  c.header('Set-Cookie', clearSessionCookie())
  return c.redirect('/candidate/auth/login')
})

app.use('/candidate/dashboard', requireRole(['candidate'], { loginPath: '/candidate/auth/login', homePath: '/candidate/dashboard' }))
app.use('/candidate/profile', requireRole(['candidate'], { loginPath: '/candidate/auth/login', homePath: '/candidate/dashboard' }))
app.use('/candidate/documents', requireRole(['candidate'], { loginPath: '/candidate/auth/login', homePath: '/candidate/dashboard' }))
app.use('/candidate/jobs/*', requireRole(['candidate'], { loginPath: '/candidate/auth/login', homePath: '/candidate/dashboard' }))
app.use('/candidate/jobs', requireRole(['candidate'], { loginPath: '/candidate/auth/login', homePath: '/candidate/dashboard' }))

const loadCandidate = async (c: any) => {
  const principal = getPrincipal(c)!
  return c.env.DB
    ? (await getCandidateByUserIdD1(c.env.DB, principal.userId)) || (await upsertCandidateProfileD1(c.env.DB, principal.userId, {}))
    : getCandidateByUserId(principal.userId) || upsertCandidateProfile(principal.userId, {})
}

app.get('/candidate/dashboard', async (c) => {
  const candidate = await loadCandidate(c)
  const applications = c.env.DB ? await listApplicationsD1(c.env.DB, candidate.id) : listApplications(candidate.id)
  const timeline = getCandidateTimeline(applications[0])
  const currentStage = timeline.find((item) => item.status === 'current')?.title || 'Đăng ký'
  const content = `<section class="grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><div class="rounded-[2rem] bg-gradient-to-br from-emerald-600 to-slate-950 p-8 text-white shadow-xl"><p class="text-sm font-bold uppercase text-emerald-100">Candidate command center</p><h1 class="mt-2 text-4xl font-black">Xin chào ${esc(candidate.fullName)}</h1><p class="mt-3 max-w-2xl text-emerald-50">Theo dõi job đã ứng tuyển, stage hồ sơ và giấy tờ còn thiếu.</p><div class="mt-6 grid gap-3 sm:grid-cols-3"><div class="rounded-2xl bg-white/15 p-4"><div class="text-2xl font-black">${applications.length}</div><div class="text-sm text-emerald-50">Hồ sơ ứng tuyển</div></div><div class="rounded-2xl bg-white/15 p-4"><div class="text-2xl font-black">${esc(candidate.germanLevel || 'A2')}</div><div class="text-sm text-emerald-50">Tiếng Đức</div></div><div class="rounded-2xl bg-white/15 p-4"><div class="text-xl font-black">${esc(currentStage)}</div><div class="text-sm text-emerald-50">Stage hiện tại</div></div></div></div><aside class="rounded-[2rem] border bg-white p-7 shadow-sm"><h2 class="text-xl font-black">Việc cần làm ngay</h2><p class="mt-2 text-slate-600">Cập nhật hồ sơ và bổ sung giấy tờ counselor cần kiểm tra.</p><div class="mt-5 flex flex-wrap gap-3"><a href="/candidate/profile" class="rounded-2xl bg-emerald-600 px-5 py-3 font-bold text-white">Cập nhật hồ sơ</a><a href="/candidate/documents" class="rounded-2xl border px-5 py-3 font-bold text-slate-800">Giấy tờ</a></div></aside></section><section class="mt-6 rounded-3xl bg-white p-7 shadow-sm border"><h2 class="text-2xl font-black">Timeline hồ sơ</h2><div class="mt-5 grid gap-3">${timeline.map((item) => `<div class="rounded-2xl border p-4 ${item.status === 'current' ? 'border-emerald-500 bg-emerald-50' : ''}"><div class="font-bold">${esc(item.title)}</div><div class="text-sm text-slate-600">${esc(item.description)}</div></div>`).join('')}</div></section>`
  return c.html(page('Candidate dashboard', content))
})

app.get('/candidate/profile', async (c) => {
  const candidate = await loadCandidate(c)
  const fieldClass = 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-950 shadow-inner outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100'
  const content = `<section class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><h1 class="text-3xl font-black">Cập nhật hồ sơ</h1><form method="post" class="mt-6 grid gap-4 md:grid-cols-2"><label class="block text-sm font-bold text-slate-800">Họ và tên<input name="fullName" value="${esc(candidate.fullName)}" class="mt-2 ${fieldClass}" /></label><label class="block text-sm font-bold text-slate-800">SĐT/Zalo<input name="phone" value="${esc(candidate.phone)}" class="mt-2 ${fieldClass}" /></label><label class="block text-sm font-bold text-slate-800">Email<input name="email" value="${esc(candidate.email)}" class="mt-2 ${fieldClass}" /></label><label class="block text-sm font-bold text-slate-800">Tỉnh/thành<input name="province" value="${esc(candidate.province)}" class="mt-2 ${fieldClass}" /></label><label class="block text-sm font-bold text-slate-800">Tiếng Đức<input name="germanLevel" value="${esc(candidate.germanLevel)}" class="mt-2 ${fieldClass}" /></label><label class="block text-sm font-bold text-slate-800">Ngành quan tâm<input name="targetCareers" value="${esc(candidate.targetCareers?.join(', '))}" class="mt-2 ${fieldClass}" /></label><button class="md:col-span-2 rounded-2xl bg-emerald-600 px-5 py-3 font-bold text-white">Lưu hồ sơ</button></form></section>`
  return c.html(page('Candidate profile', content))
})

app.post('/candidate/profile', async (c) => {
  const principal = getPrincipal(c)!
  const body = await c.req.parseBody()
  const input = {
    fullName: String(body.fullName || ''),
    phone: String(body.phone || ''),
    email: String(body.email || ''),
    province: String(body.province || ''),
    germanLevel: String(body.germanLevel || ''),
    targetCareers: String(body.targetCareers || '').split(',').map((item) => item.trim()).filter(Boolean)
  }
  if (c.env.DB) await upsertCandidateProfileD1(c.env.DB, principal.userId, input)
  else upsertCandidateProfile(principal.userId, input)
  return c.redirect('/candidate/dashboard')
})

app.get('/candidate/documents', async (c) => {
  const candidate = await loadCandidate(c)
  const applications = c.env.DB ? await listApplicationsD1(c.env.DB, candidate.id) : listApplications(candidate.id)
  const activeApplication = applications[0]
  const documents = c.env.DB ? await listCandidateDocumentsD1(c.env.DB, candidate.id, activeApplication?.id) : listCandidateDocuments(candidate.id, activeApplication?.id)
  const counts = {
    approved: documents.filter((doc) => doc.status === 'approved').length,
    submitted: documents.filter((doc) => doc.status === 'submitted').length,
    missing: documents.filter((doc) => doc.status === 'missing').length,
    needsRevision: documents.filter((doc) => doc.status === 'needs_revision').length
  }
  const statusClass: Record<string, string> = {
    approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    submitted: 'bg-blue-100 text-blue-700 border-blue-200',
    missing: 'bg-rose-100 text-rose-700 border-rose-200',
    needs_revision: 'bg-amber-100 text-amber-700 border-amber-200'
  }
  const content = `<section class="grid gap-6 lg:grid-cols-[1fr_.8fr]"><div class="rounded-[2rem] bg-gradient-to-br from-slate-950 via-emerald-900 to-teal-700 p-8 text-white"><p class="text-sm font-black uppercase tracking-[0.2em] text-emerald-100">Document checklist</p><h1 class="mt-3 text-4xl font-black">Giấy tờ hồ sơ</h1><p class="mt-3 text-emerald-50">Theo dõi giấy tờ cần nộp, deadline và phản hồi từ document officer.</p><div class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4"><div class="rounded-2xl bg-white/12 p-4"><div class="text-2xl font-black">${counts.approved}</div><div class="text-xs">Đã duyệt</div></div><div class="rounded-2xl bg-white/12 p-4"><div class="text-2xl font-black">${counts.submitted}</div><div class="text-xs">Chờ duyệt</div></div><div class="rounded-2xl bg-white/12 p-4"><div class="text-2xl font-black">${counts.needsRevision}</div><div class="text-xs">Cần sửa</div></div><div class="rounded-2xl bg-white/12 p-4"><div class="text-2xl font-black">${counts.missing}</div><div class="text-xs">Còn thiếu</div></div></div></div><aside class="rounded-[2rem] border bg-white p-7 shadow-sm"><h2 class="text-2xl font-black">Gửi giấy tờ</h2><p class="mt-2 text-sm text-slate-600">MVP dùng file URL để mô phỏng upload. Sau sẽ nối R2/storage thật.</p><form method="post" enctype="multipart/form-data" class="mt-5 space-y-3"><input name="type" class="w-full rounded-2xl border px-4 py-3" placeholder="passport / diploma / cv" /><input name="title" class="w-full rounded-2xl border px-4 py-3" placeholder="Tên giấy tờ" /><input type="file" name="file" accept="application/pdf,image/png,image/jpeg,image/webp" class="w-full rounded-2xl border px-4 py-3" /><input name="fileUrl" class="w-full rounded-2xl border px-4 py-3" placeholder="Hoặc dán link https://..." /><textarea name="note" class="w-full rounded-2xl border px-4 py-3" placeholder="Ghi chú cho officer"></textarea><button class="w-full rounded-2xl bg-emerald-600 px-5 py-3 font-bold text-white">Upload / gửi để duyệt</button></form></aside></section><section class="mt-6 grid gap-4">${documents.map((doc) => `<article class="rounded-3xl border bg-white p-5 shadow-sm"><div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between"><div><div class="text-sm font-bold uppercase tracking-wide text-slate-400">${esc(doc.type)}</div><h2 class="mt-1 text-xl font-black">${esc(doc.title)}</h2><p class="mt-2 text-sm text-slate-600">${esc(doc.note || 'Chưa có ghi chú')}</p>${doc.fileUrl ? `<a class="mt-3 inline-flex text-sm font-bold text-emerald-700" href="${esc(doc.fileUrl)}" target="_blank">Mở file đã gửi</a>` : ''}</div><div class="flex flex-col gap-2 md:items-end"><span class="rounded-full border px-3 py-1 text-xs font-black ${statusClass[doc.status] || 'bg-slate-100 text-slate-700'}">${esc(doc.status)}</span><span class="text-xs text-slate-500">Deadline: ${esc(doc.dueDate || 'chưa đặt')}</span></div></div></article>`).join('')}</section>`
  return c.html(page('Candidate documents', content))
})

app.post('/candidate/documents', async (c) => {
  const candidate = await loadCandidate(c)
  const applications = c.env.DB ? await listApplicationsD1(c.env.DB, candidate.id) : listApplications(candidate.id)
  const body = await c.req.parseBody()
  const uploadedFileUrl = body.file instanceof File ? await storeCandidateDocumentFile(c.env, candidate.id, body.file) : null
  const input = {
    type: String(body.type || '').trim(),
    title: String(body.title || '').trim(),
    status: 'submitted' as const,
    fileUrl: uploadedFileUrl || (body.fileUrl ? String(body.fileUrl) : undefined),
    note: body.note ? String(body.note) : undefined
  }
  if (input.type && input.title) {
    if (c.env.DB) await upsertCandidateDocumentD1(c.env.DB, candidate.id, applications[0]?.id, input)
    else upsertCandidateDocument(candidate.id, applications[0]?.id, input)
  }
  return c.redirect('/candidate/documents')
})

app.get('/candidate/jobs', async (c) => {
  const jobs = c.env.DB ? await listJobsD1(c.env.DB) : listJobs()
  const items = jobs.filter((job) => job.status === 'published')
  const content = `<section class="rounded-3xl bg-white p-7 shadow-sm border"><h1 class="text-3xl font-black">Jobs đang tuyển</h1><div class="mt-6 grid gap-4">${items.map((job) => `<article class="rounded-2xl border p-5"><div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><h2 class="text-xl font-bold">${esc(job.title)}</h2><p class="mt-1 text-slate-600">${esc(job.destinationCity)} · ${esc(job.salaryRange)}</p><p class="mt-2 text-sm text-slate-500">${esc(job.requirements)}</p></div><form method="post" action="/candidate/jobs/${esc(job.id)}/apply"><button class="rounded-2xl bg-slate-900 px-5 py-3 font-bold text-white">Apply</button></form></div></article>`).join('')}</div></section>`
  return c.html(page('Candidate jobs', content))
})

app.post('/candidate/jobs/:id/apply', async (c) => {
  const candidate = await loadCandidate(c)
  if (c.env.DB) await createApplicationD1(c.env.DB, candidate.id, c.req.param('id'))
  else createApplication(candidate.id, c.req.param('id'))
  return c.redirect('/candidate/dashboard')
})

export default app
