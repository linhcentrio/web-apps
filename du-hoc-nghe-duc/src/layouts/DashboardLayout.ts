import { html, raw } from 'hono/html'
import type { HtmlEscapedString } from 'hono/utils/html'
import type { SessionPrincipal } from '../domain/models'

export const dashboardLayout = (
  content: string | HtmlEscapedString | Promise<HtmlEscapedString>,
  title: string,
  principal: SessionPrincipal,
  activePath: string
) => {
  const navItems = [
    { href: '/agency/dashboard', label: 'Dashboard', icon: 'fa-gauge-high', roles: ['platform_admin', 'agency_admin', 'counselor', 'document_officer'] },
    { href: '/agency/jobs', label: 'Jobs', icon: 'fa-briefcase', roles: ['platform_admin', 'agency_admin', 'counselor'] },
    { href: '/agency/jobs/new', label: 'Tạo job', icon: 'fa-plus-circle', roles: ['platform_admin', 'agency_admin'] },
    { href: '/agency/leads', label: 'Lead CRM', icon: 'fa-user-plus', roles: ['platform_admin', 'agency_admin', 'counselor'] },
    { href: '/agency/cases', label: 'Case workflow', icon: 'fa-list-check', roles: ['platform_admin', 'agency_admin', 'counselor', 'document_officer'] },
    { href: '/agency/reminders', label: 'Nhắc việc', icon: 'fa-bell', roles: ['platform_admin', 'agency_admin', 'counselor', 'document_officer'] },
    { href: '/agency/workspace', label: 'Agency workspace', icon: 'fa-building', roles: ['platform_admin', 'agency_admin'] },
    { href: '/auth', label: 'Đổi role / login', icon: 'fa-right-to-bracket', roles: ['platform_admin', 'agency_admin', 'counselor', 'document_officer'] }
  ].filter((item) => item.roles.includes(principal.role))

  const nav = navItems
    .map(
      (item) => `
      <a href="${item.href}" class="flex items-center gap-3 rounded-xl px-4 py-3 transition ${activePath.startsWith(item.href) ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-slate-200 hover:bg-white/10'}">
        <i class="fas ${item.icon} w-5"></i>
        <span>${item.label}</span>
      </a>
    `
    )
    .join('')

  return html`<!DOCTYPE html>
    <html lang="vi">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${title}</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
      </head>
      <body class="bg-slate-100 text-slate-900">
        <div class="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
          <aside class="bg-slate-950 text-white p-6 lg:p-8">
            <a href="/agency/dashboard" class="flex items-center gap-3 mb-8">
              <div class="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center font-bold text-lg">ND</div>
              <div>
                <div class="font-semibold text-lg">NgheDuc Workspace</div>
                <div class="text-xs text-slate-400">Sprint 1 shell</div>
              </div>
            </a>
            <div class="mb-6 rounded-2xl bg-white/5 p-4 border border-white/10">
              <div class="text-xs uppercase tracking-wider text-slate-400 mb-1">Signed in as</div>
              <div class="font-semibold">${principal.fullName}</div>
              <div class="text-sm text-slate-300">${principal.email}</div>
              <div class="mt-3 inline-flex rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-200">${principal.role}</div>
            </div>
            <nav class="space-y-2">${raw(nav)}</nav>
            <div class="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">
              Demo auth baseline: đổi user bằng login demo hoặc thêm <code>?asUser=user-counselor-1</code>.
            </div>
          </aside>
          <main class="p-6 lg:p-10">
            <div class="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <div class="text-sm text-slate-500">Agency dashboard / Sprint 1</div>
                <h1 class="text-3xl font-bold text-slate-900">${title}</h1>
              </div>
              <div class="text-sm text-slate-500">Auth baseline + jobs CRUD foundation</div>
            </div>
            ${raw(content)}
          </main>
        </div>
      </body>
    </html>`
}
