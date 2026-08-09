import { Hono } from 'hono'
import { html } from 'hono/html'
import { dashboardLayout } from '../layouts/DashboardLayout'
import { getPrincipal, requireRole, sessionMiddleware, buildSessionCookie, clearSessionCookie } from '../auth/session'
import type { SessionVariables } from '../auth/session'
import { addLeadNote, createCaseReminder, getAgencyById, getCandidateById, getDashboardStats, getJobById, getLeadById, getUserByEmail, listAgencyMembers, listApplicationsByAgency, listCandidateDocuments, listCaseNotes, listCaseReminders, listConversations, listJobs, listLeadNotes, listLeads, updateApplicationWorkflow, updateCandidateDocumentStatus, updateLeadStage } from '../domain/store'
import { createCaseReminderD1, getLeadByIdD1, getUserByEmailD1, listApplicationsByAgencyD1, listCaseRemindersD1, listConversationsD1, listLeadNotesD1, listLeadsD1 } from '../domain/d1'
import type { Job, Lead } from '../domain/models'
import type { Bindings } from '../types'

type AgencyEnv = { Bindings: Bindings; Variables: SessionVariables }

const app = new Hono<AgencyEnv>()

app.use('/agency/*', sessionMiddleware)

app.get('/agency/auth/login', (c) => {
  const principal = getPrincipal(c)
  const message = c.req.query('message')
  const content = html`
    <div class="max-w-2xl mx-auto py-12">
      <div class="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
        <div class="mb-6">
          <div class="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">Sprint 1 auth baseline</div>
          <h1 class="text-3xl font-bold mt-4">Đăng nhập workspace demo</h1>
          <p class="text-slate-600 mt-2">Auth thật chưa chốt provider ở Sprint 1, nên dùng session scaffold + role-aware shell để đi tiếp.</p>
        </div>

        ${message ? html`<div class="mb-4 rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-700">${message}</div>` : ''}

        <form method="post" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Email demo</label>
            <input type="email" name="email" value="${principal?.email || 'admin@ngheduc.vn'}" class="w-full rounded-2xl border border-slate-300 px-4 py-3" />
          </div>
          <div class="grid md:grid-cols-2 gap-4 text-sm text-slate-600">
            <div class="rounded-2xl bg-slate-50 p-4">
              <div class="font-semibold text-slate-900">agency_admin</div>
              <div>admin@ngheduc.vn</div>
            </div>
            <div class="rounded-2xl bg-slate-50 p-4">
              <div class="font-semibold text-slate-900">counselor</div>
              <div>counselor@ngheduc.vn</div>
            </div>
          </div>
          <div class="flex flex-wrap gap-3">
            <button type="submit" class="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white">Vào dashboard</button>
            <a href="/agency/dashboard" class="inline-flex items-center justify-center rounded-2xl border border-slate-300 px-5 py-3 font-semibold text-slate-700">Tiếp tục với session hiện tại</a>
            <a href="/agency/auth/logout" class="inline-flex items-center justify-center rounded-2xl border border-rose-300 px-5 py-3 font-semibold text-rose-700">Đăng xuất</a>
          </div>
        </form>
      </div>
    </div>
  `
  if (principal) {
    return c.html(dashboardLayout(content, 'Auth entry', principal, '/agency/auth/login'))
  }
  return c.html(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Auth entry</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-slate-100">${content}</body></html>`)
})

app.post('/agency/auth/login', async (c) => {
  const body = await c.req.parseBody()
  const email = String(body.email || '').trim()
  const user = c.env.DB ? await getUserByEmailD1(c.env.DB, email) : getUserByEmail(email)
  if (!user) {
    return c.redirect('/agency/auth/login?message=Email%20demo%20kh%C3%B4ng%20t%E1%BB%93n%20t%E1%BA%A1i')
  }
  c.header('Set-Cookie', buildSessionCookie(user.id))
  if (user.role === 'candidate') return c.redirect('/candidate/dashboard')
  if (user.role === 'counselor') return c.redirect('/agency/leads')
  if (user.role === 'document_officer') return c.redirect('/agency/cases')
  return c.redirect('/agency/dashboard')
})

app.get('/agency/auth/logout', (c) => {
  c.header('Set-Cookie', clearSessionCookie())
  return c.redirect('/agency/auth/login?message=%C4%90%C3%A3%20x%C3%B3a%20session%20demo')
})

app.use('/agency/dashboard', requireRole(['platform_admin', 'agency_admin', 'counselor', 'document_officer']))
app.use('/agency/jobs/*', requireRole(['platform_admin', 'agency_admin', 'counselor']))
app.use('/agency/leads', requireRole(['platform_admin', 'agency_admin', 'counselor']))
app.use('/agency/cases', requireRole(['platform_admin', 'agency_admin', 'counselor', 'document_officer']))
app.use('/agency/cases/*', requireRole(['platform_admin', 'agency_admin', 'counselor', 'document_officer']))
app.use('/agency/reminders', requireRole(['platform_admin', 'agency_admin', 'counselor', 'document_officer']))
app.use('/agency/workspace', requireRole(['platform_admin', 'agency_admin', 'counselor', 'document_officer']))

app.get('/agency/dashboard', (c) => {
  const principal = getPrincipal(c)!
  const agency = getAgencyById(principal.activeAgencyId || principal.agencyIds[0])
  if (!agency) return c.redirect('/agency/auth/login')
  const stats = getDashboardStats(agency.id)
  const recentJobs = listJobs(agency.id).slice(0, 5)

  const content = html`
    <div class="grid lg:grid-cols-4 gap-4 mb-6">
      ${[
        { label: 'Tổng jobs', value: stats.totalJobs, tone: 'from-blue-500 to-cyan-500' },
        { label: 'Published', value: stats.publishedJobs, tone: 'from-emerald-500 to-green-500' },
        { label: 'Draft', value: stats.draftJobs, tone: 'from-amber-500 to-orange-500' },
        { label: 'Leads mới', value: stats.newLeads, tone: 'from-rose-500 to-orange-500' }
      ].map(
        (item) => html`<div class="rounded-3xl bg-gradient-to-br ${item.tone} p-[1px] shadow-lg"><div class="rounded-[calc(1.5rem-1px)] bg-white p-5"><div class="text-sm text-slate-500">${item.label}</div><div class="mt-3 text-3xl font-bold text-slate-900">${item.value}</div></div></div>`
      )}
    </div>

    <div class="grid xl:grid-cols-[2fr_1fr] gap-6">
      <section class="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="text-xl font-bold">Bảng điều phối tuyển dụng</h2>
            <p class="text-sm text-slate-500">Job đang mở, deadline và lead mới để counselor xử lý trong ngày.</p>
          </div>
          <a href="/agency/jobs/new" class="rounded-2xl bg-blue-600 px-4 py-2 font-medium text-white">Tạo job</a>
        </div>
        <div class="overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead>
              <tr class="text-left text-slate-500 border-b">
                <th class="py-3 pr-4">Job</th>
                <th class="py-3 pr-4">Địa điểm</th>
                <th class="py-3 pr-4">Trạng thái</th>
                <th class="py-3">Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${recentJobs.map(
                (job) => html`<tr class="border-b border-slate-100"><td class="py-3 pr-4"><div class="font-semibold text-slate-900">${job.title}</div><div class="text-slate-500">${job.salaryRange}</div></td><td class="py-3 pr-4">${job.locationGermany}</td><td class="py-3 pr-4"><span class="inline-flex rounded-full bg-slate-100 px-3 py-1 capitalize text-slate-700">${job.status}</span></td><td class="py-3"><a class="text-blue-600 font-medium" href="/agency/jobs/${job.id}">Xem chi tiết</a></td></tr>`
              )}
            </tbody>
          </table>
        </div>
      </section>

      <aside class="space-y-6">
        <section class="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
          <h2 class="text-xl font-bold mb-2">Agency workspace</h2>
          <div class="text-sm text-slate-500 mb-4">Foundation cho agency entity + membership</div>
          <dl class="space-y-3 text-sm">
            <div><dt class="text-slate-500">Agency</dt><dd class="font-semibold text-slate-900">${agency.name}</dd></div>
            <div><dt class="text-slate-500">Slug</dt><dd class="font-semibold text-slate-900">${agency.slug}</dd></div>
            <div><dt class="text-slate-500">Contact</dt><dd class="font-semibold text-slate-900">${agency.contactName} · ${agency.contactEmail}</dd></div>
          </dl>
          <a href="/agency/workspace" class="mt-5 inline-flex rounded-2xl border border-slate-300 px-4 py-2 font-medium text-slate-700">Xem workspace</a>
        </section>
        <section class="rounded-3xl bg-slate-950 p-6 shadow-sm text-white">
          <h2 class="text-xl font-bold mb-2">Hôm nay cần xử lý</h2>
          <ul class="space-y-3 text-sm text-slate-200">
            <li class="rounded-2xl bg-white/10 p-3">Gọi lại lead mới trong 15 phút đầu.</li>
            <li class="rounded-2xl bg-white/10 p-3">Đưa job draft sang review trước khi publish.</li>
            <li class="rounded-2xl bg-white/10 p-3">Cập nhật stage case có note/follow-up rõ ràng.</li>
          </ul>
        </section>
      </aside>
    </div>
  `

  return c.html(dashboardLayout(content, 'Agency dashboard', principal, '/agency/dashboard'))
})


app.get('/agency/reminders', async (c) => {
  const principal = getPrincipal(c)!
  const agencyId = principal.activeAgencyId || principal.agencyIds[0]
  const [reminders, cases] = c.env.DB
    ? [await listCaseRemindersD1(c.env.DB, agencyId), await listApplicationsByAgencyD1(c.env.DB, agencyId)]
    : [listCaseReminders(agencyId), listApplicationsByAgency(agencyId)]
  const openReminders = reminders.filter((item) => item.status === 'open')
  const overdue = openReminders.filter((item) => new Date(item.dueAt).getTime() < Date.now()).length
  const content = html`
    <section class="space-y-6">
      <div class="rounded-[2rem] bg-gradient-to-br from-amber-500 via-orange-600 to-slate-950 p-7 text-white shadow-xl">
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-amber-100">Reminder command center</p>
        <div class="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div><h2 class="text-3xl font-black">Nhắc việc counselor & document officer</h2><p class="mt-2 max-w-2xl text-amber-50">Theo dõi follow-up, hồ sơ trễ hạn và việc cần chốt trong từng application.</p></div>
          <div class="grid grid-cols-3 gap-3 text-center"><div class="rounded-2xl bg-white/15 p-4"><div class="text-3xl font-black">${reminders.length}</div><div class="text-xs text-amber-50">Tổng</div></div><div class="rounded-2xl bg-white/15 p-4"><div class="text-3xl font-black">${openReminders.length}</div><div class="text-xs text-amber-50">Open</div></div><div class="rounded-2xl bg-white/15 p-4"><div class="text-3xl font-black">${overdue}</div><div class="text-xs text-amber-50">Quá hạn</div></div></div>
        </div>
      </div>
      <div class="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <section class="rounded-3xl border bg-white p-6 shadow-sm"><h3 class="text-2xl font-black">Tạo nhắc việc</h3><form method="post" class="mt-5 space-y-3"><select name="applicationId" class="w-full rounded-2xl border px-4 py-3">${cases.map((item) => html`<option value="${item.id}">${item.id} · ${item.currentStage}</option>`)}</select><input name="title" required class="w-full rounded-2xl border px-4 py-3" placeholder="Gọi lại phụ huynh / kiểm tra giấy tờ" /><input name="dueAt" required type="datetime-local" class="w-full rounded-2xl border px-4 py-3" /><textarea name="note" class="w-full rounded-2xl border px-4 py-3" placeholder="Ghi chú follow-up"></textarea><button class="w-full rounded-2xl bg-amber-600 px-5 py-3 font-bold text-white">Tạo reminder</button></form></section>
        <section class="rounded-3xl border bg-white p-6 shadow-sm"><div class="flex items-center justify-between"><h3 class="text-2xl font-black">Danh sách nhắc việc</h3><span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">${reminders.length} items</span></div><div class="mt-5 space-y-3">${reminders.map((item) => html`<article class="rounded-2xl border p-4 ${item.status === 'open' ? 'bg-amber-50/60' : 'bg-slate-50'}"><div class="flex flex-col gap-2 md:flex-row md:items-start md:justify-between"><div><div class="font-black text-slate-950">${item.title}</div><div class="mt-1 text-sm text-slate-600">Case: <a class="font-bold text-blue-700" href="/agency/cases/${item.applicationId}">${item.applicationId}</a> · Owner: ${item.ownerUserId || 'chưa gán'}</div><p class="mt-2 text-sm text-slate-600">${item.note || 'Không có ghi chú'}</p></div><div class="text-right text-xs"><div class="rounded-full bg-slate-900 px-3 py-1 font-bold text-white">${item.status}</div><div class="mt-2 text-slate-500">${item.dueAt}</div></div></div></article>`)}</div></section>
      </div>
    </section>
  `
  return c.html(dashboardLayout(content, 'Reminder center', principal, '/agency/reminders'))
})

app.post('/agency/reminders', async (c) => {
  const principal = getPrincipal(c)!
  const agencyId = principal.activeAgencyId || principal.agencyIds[0]
  const body = await c.req.parseBody()
  const dueRaw = String(body.dueAt || '').trim()
  const dueAt = dueRaw ? new Date(dueRaw).toISOString() : ''
  const input = {
    applicationId: String(body.applicationId || '').trim(),
    title: String(body.title || '').trim(),
    dueAt,
    note: body.note ? String(body.note) : undefined
  }
  if (input.applicationId && input.title && input.dueAt) {
    if (c.env.DB) await createCaseReminderD1(c.env.DB, agencyId, principal.userId, input)
    else createCaseReminder(agencyId, principal.userId, input)
  }
  return c.redirect('/agency/reminders')
})

app.get('/agency/workspace', (c) => {
  const principal = getPrincipal(c)!
  const agency = getAgencyById(principal.activeAgencyId || principal.agencyIds[0])
  if (!agency) return c.redirect('/agency/auth/login')
  const members = listAgencyMembers(agency.id)

  const content = html`
    <div class="grid xl:grid-cols-[1.3fr_1fr] gap-6">
      <section class="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
        <h2 class="text-xl font-bold mb-4">Agency profile</h2>
        <div class="grid md:grid-cols-2 gap-4 text-sm">
          <div class="rounded-2xl bg-slate-50 p-4"><div class="text-slate-500">Tên agency</div><div class="mt-2 font-semibold">${agency.name}</div></div>
          <div class="rounded-2xl bg-slate-50 p-4"><div class="text-slate-500">Slug</div><div class="mt-2 font-semibold">${agency.slug}</div></div>
          <div class="rounded-2xl bg-slate-50 p-4"><div class="text-slate-500">Contact name</div><div class="mt-2 font-semibold">${agency.contactName}</div></div>
          <div class="rounded-2xl bg-slate-50 p-4"><div class="text-slate-500">Contact email</div><div class="mt-2 font-semibold">${agency.contactEmail}</div></div>
        </div>
      </section>
      <section class="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
        <h2 class="text-xl font-bold mb-4">Membership baseline</h2>
        <div class="space-y-3">
          ${members.map((member) => html`<div class="rounded-2xl border border-slate-200 p-4"><div class="font-semibold text-slate-900">${member.userId}</div><div class="text-sm text-slate-500">role_in_agency: ${member.roleInAgency}</div></div>`)}
        </div>
      </section>
    </div>
  `

  return c.html(dashboardLayout(content, 'Agency workspace', principal, '/agency/workspace'))
})

const leadStageLabels: Record<Lead['stage'], string> = {
  new: 'Mới',
  contacted: 'Đã liên hệ',
  qualified: 'Đủ điều kiện',
  proposal: 'Tư vấn hồ sơ',
  won: 'Chốt',
  lost: 'Rớt'
}

app.get('/agency/leads', async (c) => {
  const principal = getPrincipal(c)!
  const agencyId = principal.activeAgencyId || principal.agencyIds[0]
  const items = c.env.DB ? await listLeadsD1(c.env.DB, agencyId) : listLeads(agencyId)
  const stages = Object.entries(leadStageLabels)
  const content = html`
    <section class="space-y-6">
      <div class="rounded-[2rem] bg-gradient-to-br from-slate-950 to-blue-950 p-7 text-white shadow-xl">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div><p class="text-sm font-bold uppercase text-blue-200">Lead command center</p><h2 class="mt-2 text-3xl font-black">Pipeline tư vấn ứng viên</h2><p class="mt-2 text-blue-100">Ưu tiên lead điểm cao, theo dõi stage, và mở follow-up rõ ràng cho counselor.</p></div>
          <div class="grid grid-cols-3 gap-3 text-center"><div class="rounded-2xl bg-white/10 p-4"><div class="text-2xl font-black">${items.length}</div><div class="text-xs text-blue-100">Leads</div></div><div class="rounded-2xl bg-white/10 p-4"><div class="text-2xl font-black">${items.filter((lead) => lead.stage === 'new').length}</div><div class="text-xs text-blue-100">Mới</div></div><div class="rounded-2xl bg-white/10 p-4"><div class="text-2xl font-black">${items.filter((lead) => lead.score >= 80).length}</div><div class="text-xs text-blue-100">Hot</div></div></div>
        </div>
      </div>
      <div class="grid gap-4 xl:grid-cols-3">
        ${stages.map(([stage, label]) => html`<div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"><div class="mb-4 flex items-center justify-between"><h3 class="font-black text-slate-900">${label}</h3><span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">${items.filter((lead) => lead.stage === stage).length}</span></div><div class="space-y-3">${items.filter((lead) => lead.stage === stage).map((lead) => html`<article class="rounded-2xl border border-slate-100 bg-slate-50 p-4"><div class="flex items-start justify-between gap-3"><div><div class="font-bold text-slate-950">${lead.name}</div><div class="text-sm text-slate-500">${lead.phone}${lead.email ? ` · ${lead.email}` : ''}</div></div><span class="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">${lead.score}</span></div><div class="mt-3 flex flex-wrap gap-2 text-xs"><span class="rounded-full bg-slate-900 px-3 py-1 font-bold text-white">${lead.source}</span><span class="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">${lead.career || 'Chưa chọn ngành'}</span></div><div class="mt-3 whitespace-pre-line text-sm text-slate-600">${lead.message || 'Chưa có ghi chú / AI summary'}</div><div class="mt-4 flex flex-wrap gap-2 text-xs"><a class="rounded-full bg-slate-950 px-3 py-1 font-semibold text-white" href="/agency/leads/${lead.id}">Mở lead detail</a><span class="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">Gọi lại</span><span class="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">Hẹn tư vấn</span></div></article>`)}</div></div>`)}
      </div>
    </section>
  `
  return c.html(dashboardLayout(content, 'Lead CRM', principal, '/agency/leads'))
})

app.get('/agency/leads/:id', async (c) => {
  const principal = getPrincipal(c)!
  const lead = c.env.DB ? await getLeadByIdD1(c.env.DB, c.req.param('id')) : getLeadById(c.req.param('id'))
  if (!lead) return c.redirect('/agency/leads')
  const notes = c.env.DB ? await listLeadNotesD1(c.env.DB, lead.id) : listLeadNotes(lead.id)
  const conversations = c.env.DB ? await listConversationsD1(c.env.DB, { leadId: lead.id }) : listConversations({ leadId: lead.id })
  const content = html`
    <section class="space-y-6">
      <div class="rounded-[2rem] bg-gradient-to-br from-slate-950 to-emerald-900 p-7 text-white shadow-xl">
        <a href="/agency/leads" class="text-sm font-bold text-emerald-100">← Quay lại lead CRM</a>
        <div class="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div><p class="text-sm font-bold uppercase text-emerald-200">Lead detail</p><h2 class="mt-2 text-3xl font-black">${lead.name}</h2><p class="mt-2 text-emerald-100">${lead.phone}${lead.email ? ` · ${lead.email}` : ''}</p></div>
          <div class="rounded-2xl bg-white/15 px-5 py-4 text-center"><div class="text-3xl font-black">${lead.score}</div><div class="text-xs text-emerald-100">AI score</div></div>
        </div>
        <div class="mt-5 flex flex-wrap gap-3 text-sm"><span class="rounded-full bg-white/15 px-4 py-2">Stage: ${leadStageLabels[lead.stage]}</span><span class="rounded-full bg-white/15 px-4 py-2">Source: ${lead.source}</span><span class="rounded-full bg-white/15 px-4 py-2">Career: ${lead.career || 'chưa rõ'}</span></div>
      </div>
      <div class="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
        <section class="rounded-3xl border bg-white p-6 shadow-sm"><h3 class="text-2xl font-black">AI summary & notes</h3><div class="mt-4 rounded-2xl bg-slate-50 p-4 text-sm whitespace-pre-line text-slate-700">${lead.message || 'Chưa có summary từ chatbot.'}</div><div class="mt-5 space-y-3">${notes.map((note) => html`<article class="rounded-2xl border p-4 text-sm"><div class="font-bold text-slate-900">${note.authorId}</div><p class="mt-1 text-slate-600">${note.body}</p><div class="mt-2 text-xs text-slate-400">${note.createdAt}</div></article>`)}</div></section>
        <section class="rounded-3xl border bg-white p-6 shadow-sm"><div class="flex items-center justify-between"><h3 class="text-2xl font-black">Chatbot transcript</h3><span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">${conversations.length} lượt</span></div><div class="mt-5 space-y-4">${conversations.map((conv) => html`<article class="rounded-2xl border border-slate-200 p-4"><div class="mb-3 flex flex-wrap gap-2 text-xs"><span class="rounded-full bg-slate-900 px-3 py-1 font-bold text-white">${conv.source}</span>${conv.intent ? html`<span class="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-700">${conv.intent}</span>` : ''}${conv.matchedJobIds.length ? html`<span class="rounded-full bg-blue-50 px-3 py-1 font-bold text-blue-700">Jobs: ${conv.matchedJobIds.join(', ')}</span>` : ''}</div><div class="rounded-2xl bg-slate-50 p-3 text-sm"><div class="font-bold text-slate-900">Ứng viên</div><p class="mt-1 whitespace-pre-line text-slate-700">${conv.userMessage}</p></div><div class="mt-3 rounded-2xl bg-emerald-50 p-3 text-sm"><div class="font-bold text-emerald-900">AI agent</div><p class="mt-1 whitespace-pre-line text-emerald-900">${conv.assistantResponse}</p></div><div class="mt-3 text-xs text-slate-400">${conv.createdAt}</div></article>`)}</div></section>
      </div>
    </section>
  `
  return c.html(dashboardLayout(content, 'Lead detail', principal, '/agency/leads'))
})

const caseStages = ['lead_new', 'advised', 'contract_signed', 'docs_collecting', 'language_training', 'visa_preparing', 'visa_granted', 'waiting_departure', 'departed']

app.get('/agency/cases', (c) => {
  const principal = getPrincipal(c)!
  const agencyId = principal.activeAgencyId || principal.agencyIds[0]
  const cases = listApplicationsByAgency(agencyId)
  const members = listAgencyMembers(agencyId)
  const content = html`
    <section class="space-y-6">
      <div class="rounded-[2rem] bg-white p-7 shadow-sm border border-slate-200"><div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p class="text-sm font-bold uppercase text-indigo-600">Case operations board</p><h2 class="mt-2 text-3xl font-black">Hồ sơ đang xử lý</h2><p class="mt-2 text-slate-600">Cập nhật owner, stage, note và xem 3 ghi chú mới nhất cho từng application.</p></div><div class="rounded-2xl bg-slate-950 px-5 py-4 text-center text-white"><div class="text-3xl font-black">${cases.length}</div><div class="text-xs text-slate-300">Active cases</div></div></div></div>
      <div class="grid gap-4 xl:grid-cols-3">
        ${caseStages.map((stage) => html`<div class="rounded-3xl border border-slate-200 bg-slate-50 p-4"><div class="mb-4 flex items-center justify-between"><h3 class="font-black text-slate-900">${stage}</h3><span class="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600">${cases.filter((item) => item.currentStage === stage).length}</span></div><div class="space-y-3">${cases.filter((item) => item.currentStage === stage).map((item) => html`<article class="rounded-2xl bg-white p-4 shadow-sm border border-slate-100"><div class="font-bold text-slate-950">Application ${item.id}</div><a class="mt-2 inline-flex text-xs font-bold text-blue-700" href="/agency/cases/${item.id}">Mở case detail</a><div class="mt-1 text-xs text-slate-500">Job: ${item.jobId}<br/>Candidate: ${item.candidateId}</div><div class="mt-3 flex flex-wrap gap-2 text-xs"><span class="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700">Owner: ${item.ownerUserId || 'chưa gán'}</span></div><form method="post" action="/agency/cases/${item.id}" class="mt-4 grid gap-2"><select name="currentStage" class="rounded-xl border px-3 py-2">${caseStages.map((option) => html`<option value="${option}" ${item.currentStage === option ? 'selected' : ''}>${option}</option>`)}</select><select name="ownerUserId" class="rounded-xl border px-3 py-2"><option value="">Chưa gán</option>${members.map((member) => html`<option value="${member.userId}" ${item.ownerUserId === member.userId ? 'selected' : ''}>${member.userId}</option>`)}</select><input name="note" class="rounded-xl border px-3 py-2" placeholder="Note / follow-up mới" /><button class="rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white">Cập nhật case</button></form><div class="mt-3 space-y-2">${listCaseNotes(item.id).slice(0, 3).map((note) => html`<div class="rounded-xl bg-slate-50 px-3 py-2 text-xs"><span class="font-semibold">${note.type}</span> · ${note.body}</div>`)}</div></article>`)}</div></div>`)}
      </div>
    </section>
  `
  return c.html(dashboardLayout(content, 'Case workflow', principal, '/agency/cases'))
})

app.post('/agency/cases/:id', async (c) => {
  const principal = getPrincipal(c)!
  const body = await c.req.parseBody()
  updateApplicationWorkflow(c.req.param('id'), principal.userId, {
    currentStage: String(body.currentStage || ''),
    ownerUserId: String(body.ownerUserId || ''),
    note: String(body.note || '')
  })
  return c.redirect('/agency/cases')
})


app.get('/agency/cases/:id', (c) => {
  const principal = getPrincipal(c)!
  const agencyId = principal.activeAgencyId || principal.agencyIds[0]
  const application = listApplicationsByAgency(agencyId).find((item) => item.id === c.req.param('id'))
  if (!application) return c.redirect('/agency/cases')
  const candidate = getCandidateById(application.candidateId)
  const job = getJobById(application.jobId)
  const documents = listCandidateDocuments(application.candidateId, application.id)
  const notes = listCaseNotes(application.id)
  const statusClass: Record<string, string> = {
    approved: 'bg-emerald-100 text-emerald-700',
    submitted: 'bg-blue-100 text-blue-700',
    missing: 'bg-rose-100 text-rose-700',
    needs_revision: 'bg-amber-100 text-amber-700'
  }
  const content = html`
    <section class="space-y-6">
      <div class="rounded-[2rem] bg-gradient-to-br from-slate-950 to-indigo-800 p-7 text-white">
        <a href="/agency/cases" class="text-sm font-bold text-indigo-100">← Quay lại cases</a>
        <h2 class="mt-3 text-3xl font-black">Case ${application.id}</h2>
        <p class="mt-2 text-indigo-100">${candidate?.fullName || application.candidateId} · ${job?.title || application.jobId}</p>
        <div class="mt-5 flex flex-wrap gap-3 text-sm"><span class="rounded-full bg-white/15 px-4 py-2">Stage: ${application.currentStage}</span><span class="rounded-full bg-white/15 px-4 py-2">Owner: ${application.ownerUserId || 'chưa gán'}</span></div>
      </div>
      <div class="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
        <section class="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 class="text-2xl font-black">Document checklist</h3>
          <div class="mt-5 space-y-4">${documents.map((doc) => html`<article class="rounded-2xl border p-4"><div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between"><div><div class="text-xs font-bold uppercase text-slate-400">${doc.type}</div><h4 class="text-lg font-black text-slate-950">${doc.title}</h4><p class="mt-1 text-sm text-slate-600">${doc.note || 'Chưa có ghi chú'}</p><p class="mt-1 text-xs text-slate-500">Due: ${doc.dueDate || 'chưa đặt'}</p></div><span class="rounded-full px-3 py-1 text-xs font-black ${statusClass[doc.status] || 'bg-slate-100 text-slate-700'}">${doc.status}</span></div><form method="post" action="/agency/cases/${application.id}/documents/${doc.id}" class="mt-4 grid gap-2 md:grid-cols-[180px_1fr_auto]"><select name="status" class="rounded-xl border px-3 py-2"><option value="missing" ${doc.status === 'missing' ? 'selected' : ''}>missing</option><option value="submitted" ${doc.status === 'submitted' ? 'selected' : ''}>submitted</option><option value="needs_revision" ${doc.status === 'needs_revision' ? 'selected' : ''}>needs_revision</option><option value="approved" ${doc.status === 'approved' ? 'selected' : ''}>approved</option></select><input name="note" class="rounded-xl border px-3 py-2" placeholder="Review note" /><button class="rounded-xl bg-indigo-600 px-4 py-2 font-bold text-white">Review</button></form></article>`)}</div>
        </section>
        <aside class="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 class="text-2xl font-black">Case notes</h3>
          <div class="mt-5 space-y-3">${notes.map((note) => html`<article class="rounded-2xl border p-4 text-sm"><div class="font-bold text-slate-900">${note.type} · ${note.authorId}</div><p class="mt-1 text-slate-600">${note.body}</p><div class="mt-2 text-xs text-slate-400">${note.createdAt}</div></article>`)}</div>
        </aside>
      </div>
    </section>`
  return c.html(dashboardLayout(content, 'Case detail', principal, '/agency/cases'))
})

app.post('/agency/cases/:caseId/documents/:documentId', async (c) => {
  const principal = getPrincipal(c)!
  const body = await c.req.parseBody()
  updateCandidateDocumentStatus(c.req.param('documentId'), principal.userId, String(body.status || 'submitted') as any, String(body.note || ''))
  return c.redirect(`/agency/cases/${c.req.param('caseId')}`)
})

type JobFormValues = Partial<Pick<Job, 'title' | 'category' | 'locationGermany' | 'salaryRange' | 'quantity' | 'deadline' | 'status' | 'requirements' | 'benefits'>>

const jobForm = (mode: 'create' | 'edit', values?: JobFormValues) => html`
  <div class="mb-6 grid gap-4 lg:grid-cols-3">
    <div class="rounded-2xl bg-blue-50 p-4"><div class="text-sm font-bold text-blue-700">1. Brief tuyển dụng</div><p class="mt-1 text-sm text-slate-600">Nhập nghề, địa điểm, lương và số lượng cần tuyển.</p></div>
    <div class="rounded-2xl bg-emerald-50 p-4"><div class="text-sm font-bold text-emerald-700">2. AI draft hoặc thủ công</div><p class="mt-1 text-sm text-slate-600">AI tạo bản nháp; nếu provider lỗi hệ thống fallback an toàn.</p></div>
    <div class="rounded-2xl bg-amber-50 p-4"><div class="text-sm font-bold text-amber-700">3. Review & publish</div><p class="mt-1 text-sm text-slate-600">Counselor kiểm tra điều kiện, benefit, deadline trước khi publish.</p></div>
  </div>
  <form method="post" class="space-y-4">
    <div class="grid md:grid-cols-2 gap-4">
      <div class="md:col-span-2">
        <label class="block text-sm font-medium text-slate-700 mb-2">Tiêu đề job</label>
        <input name="title" required value="${values?.title || ''}" class="w-full rounded-2xl border border-slate-300 px-4 py-3" />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">Category</label>
        <input name="category" required value="${values?.category || ''}" class="w-full rounded-2xl border border-slate-300 px-4 py-3" />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">Location</label>
        <input name="locationGermany" required value="${values?.locationGermany || ''}" class="w-full rounded-2xl border border-slate-300 px-4 py-3" />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">Salary range</label>
        <input name="salaryRange" required value="${values?.salaryRange || ''}" class="w-full rounded-2xl border border-slate-300 px-4 py-3" />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">Số lượng</label>
        <input type="number" min="1" name="quantity" required value="${values?.quantity || 1}" class="w-full rounded-2xl border border-slate-300 px-4 py-3" />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">Deadline</label>
        <input type="date" name="deadline" required value="${values?.deadline || ''}" class="w-full rounded-2xl border border-slate-300 px-4 py-3" />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">Status</label>
        <select name="status" class="w-full rounded-2xl border border-slate-300 px-4 py-3">
          ${['draft', 'review', 'published', 'closed'].map((status) => html`<option value="${status}" ${values?.status === status ? 'selected' : ''}>${status}</option>`)}
        </select>
      </div>
      <div class="md:col-span-2">
        <label class="block text-sm font-medium text-slate-700 mb-2">Requirements</label>
        <textarea name="requirements" rows="4" class="w-full rounded-2xl border border-slate-300 px-4 py-3">${values?.requirements || ''}</textarea>
      </div>
      <div class="md:col-span-2">
        <label class="block text-sm font-medium text-slate-700 mb-2">Benefits</label>
        <textarea name="benefits" rows="4" class="w-full rounded-2xl border border-slate-300 px-4 py-3">${values?.benefits || ''}</textarea>
      </div>
    </div>
    <div class="flex flex-wrap gap-3">
      ${mode === 'create' ? html`<button type="submit" name="generateWithAI" value="true" formnovalidate class="rounded-2xl bg-emerald-600 px-5 py-3 font-semibold text-white">AI tạo job từ gợi ý</button>` : ''}
      <button type="submit" class="rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white">${mode === 'create' ? 'Tạo job thủ công' : 'Cập nhật job'}</button>
    </div>
  </form>
`

app.get('/agency/jobs', (c) => {
  const principal = getPrincipal(c)!
  const agencyId = principal.activeAgencyId || principal.agencyIds[0]
  const items = listJobs(agencyId)
  const content = html`
    <section class="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-xl font-bold">Jobs management</h2>
          <p class="text-sm text-slate-500">List/view/update foundation cho agency</p>
        </div>
        <a href="/agency/jobs/new" class="rounded-2xl bg-blue-600 px-4 py-2 font-medium text-white">Tạo job mới</a>
      </div>
      <div class="grid gap-4">
        ${items.map(
          (job) => html`<article class="rounded-2xl border border-slate-200 p-5"><div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between"><div><div class="flex items-center gap-3 mb-2"><h3 class="text-lg font-semibold text-slate-900">${job.title}</h3><span class="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wide text-slate-600">${job.status}</span></div><p class="text-sm text-slate-600">${job.locationGermany} · ${job.salaryRange}</p><p class="text-sm text-slate-500 mt-2">${job.requirements}</p></div><div class="flex gap-3"><a href="/agency/jobs/${job.id}" class="rounded-2xl border border-slate-300 px-4 py-2 font-medium text-slate-700">Xem</a><a href="/agency/jobs/${job.id}/edit" class="rounded-2xl bg-slate-900 px-4 py-2 font-medium text-white">Sửa</a></div></div></article>`
        )}
      </div>
    </section>
  `
  return c.html(dashboardLayout(content, 'Jobs', principal, '/agency/jobs'))
})

app.get('/agency/jobs/new', (c) => {
  const principal = getPrincipal(c)!
  const content = html`<section class="rounded-3xl bg-white p-6 shadow-sm border border-slate-200"><div class="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between"><div><p class="text-sm font-bold uppercase text-blue-600">Job generator</p><h2 class="mt-1 text-3xl font-black">Tạo job tuyển sinh mới</h2><p class="text-sm text-slate-500">Luồng tạo job rõ ràng: brief, AI/fallback draft, review, publish.</p></div><a href="/agency/jobs" class="rounded-2xl border px-4 py-2 font-semibold text-slate-700">Quay lại jobs</a></div>${jobForm('create', { status: 'draft', quantity: 1 })}</section>`
  return c.html(dashboardLayout(content, 'Tạo job', principal, '/agency/jobs/new'))
})

app.post('/agency/jobs/new', async (c) => {
  const principal = getPrincipal(c)!
  const form = await c.req.parseBody()
  const payload = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, String(value)]))
  await fetch(new URL('/api/agency/jobs', c.req.url), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...payload,
      generateWithAI: payload.generateWithAI === 'true',
      quantity: Number(payload.quantity || 1)
    })
  })
  return c.redirect('/agency/jobs')
})

app.get('/agency/jobs/:id', (c) => {
  const principal = getPrincipal(c)!
  const job = getJobById(c.req.param('id'))
  if (!job) return c.redirect('/agency/jobs')
  const content = html`
    <section class="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
      <div class="flex items-start justify-between gap-4 mb-6">
        <div>
          <div class="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wide text-slate-600 mb-3">${job.status}</div>
          <h2 class="text-2xl font-bold">${job.title}</h2>
          <p class="text-slate-500 mt-2">${job.locationGermany} · ${job.salaryRange}</p>
        </div>
        <a href="/agency/jobs/${job.id}/edit" class="rounded-2xl bg-slate-900 px-4 py-2 font-medium text-white">Sửa job</a>
      </div>
      <div class="grid md:grid-cols-2 gap-4 text-sm">
        <div class="rounded-2xl bg-slate-50 p-4"><div class="text-slate-500">Category</div><div class="mt-2 font-semibold">${job.category}</div></div>
        <div class="rounded-2xl bg-slate-50 p-4"><div class="text-slate-500">Deadline</div><div class="mt-2 font-semibold">${job.deadline}</div></div>
        <div class="rounded-2xl bg-slate-50 p-4 md:col-span-2"><div class="text-slate-500">Requirements</div><div class="mt-2 whitespace-pre-line">${job.requirements}</div></div>
        <div class="rounded-2xl bg-slate-50 p-4 md:col-span-2"><div class="text-slate-500">Benefits</div><div class="mt-2 whitespace-pre-line">${job.benefits}</div></div>
      </div>
    </section>
  `
  return c.html(dashboardLayout(content, 'Chi tiết job', principal, '/agency/jobs'))
})

app.get('/agency/jobs/:id/edit', (c) => {
  const principal = getPrincipal(c)!
  const job = getJobById(c.req.param('id'))
  if (!job) return c.redirect('/agency/jobs')
  const content = html`<section class="rounded-3xl bg-white p-6 shadow-sm border border-slate-200"><h2 class="text-xl font-bold mb-2">Sửa job</h2><p class="text-sm text-slate-500 mb-6">Update foundation cho Sprint 1.</p>${jobForm('edit', job)}</section>`
  return c.html(dashboardLayout(content, 'Sửa job', principal, '/agency/jobs'))
})

app.post('/agency/jobs/:id/edit', async (c) => {
  const form = await c.req.parseBody()
  const response = await fetch(new URL(`/api/agency/jobs/${c.req.param('id')}`, c.req.url), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...Object.fromEntries(Object.entries(form).map(([key, value]) => [key, String(value)])),
      quantity: Number(form.quantity || 1)
    })
  })
  if (!response.ok) {
    return c.redirect('/agency/jobs')
  }
  return c.redirect(`/agency/jobs/${c.req.param('id')}`)
})

export default app

