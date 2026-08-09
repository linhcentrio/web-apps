import { Hono } from 'hono'
import type { Context } from 'hono'
import { html } from 'hono/html'
import { listMarketplaceJobsD1 } from '../domain/d1'
import type { Job } from '../domain/models'
import { listMarketplaceJobs } from '../domain/store'
import { baseLayout } from '../layouts/BaseLayout'
import { mobilityMarkets } from '../data/markets'
import type { Bindings } from '../types'

const app = new Hono<{ Bindings: Bindings }>()
type OrdersEnv = { Bindings: Bindings }

const countryLabels: Record<string, string> = {
  germany: 'Đức',
  australia: 'Úc',
  canada: 'Canada',
  japan: 'Nhật Bản',
  korea: 'Hàn Quốc',
  taiwan: 'Đài Loan',
  usa: 'Mỹ'
}

const categoryLabels: Record<string, string> = {
  nursing: 'Điều dưỡng',
  mechanic: 'Cơ khí',
  hotel: 'Nhà hàng - khách sạn',
  electronic: 'Điện tử',
  food: 'Thực phẩm',
  construction: 'Xây dựng',
  caregiver: 'Chăm sóc người cao tuổi',
  welder: 'Hàn',
  it: 'Công nghệ thông tin'
}

const pathwayHint = (country: string) => {
  if (country === 'canada' || country === 'usa' || country === 'australia') return 'Du học / định cư'
  if (country === 'japan' || country === 'korea' || country === 'taiwan') return 'XKLĐ / tay nghề'
  return 'Du học nghề / tay nghề'
}

const getMarketplaceJobs = async (c: Context<OrdersEnv>, filters: { country?: string; category?: string } = {}) =>
  c.env.DB ? listMarketplaceJobsD1(c.env.DB, filters) : listMarketplaceJobs(filters)

const formatDate = (value: string) => {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('vi-VN').format(date)
}

const jobCard = (job: Job) => html`
  <a href="/chuong-trinh/${job.slug}" class="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl">
    <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
      <span>${countryLabels[job.destinationCountry] || job.destinationCountry}</span>
      <span class="h-1 w-1 rounded-full bg-slate-300"></span>
      <span>${categoryLabels[job.category] || job.category}</span>
      <span class="h-1 w-1 rounded-full bg-slate-300"></span>
      <span>${pathwayHint(job.destinationCountry)}</span>
    </div>
    <h2 class="mt-4 text-2xl font-black text-slate-950 transition-colors group-hover:text-blue-700">${job.title}</h2>
    <div class="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
      <div class="rounded-2xl bg-slate-50 p-4"><span class="block text-xs font-bold uppercase text-slate-400">Địa điểm</span>${job.destinationCity || job.locationGermany}</div>
      <div class="rounded-2xl bg-emerald-50 p-4 text-emerald-800"><span class="block text-xs font-bold uppercase text-emerald-500">Lương</span>${job.salaryRange}</div>
      <div class="rounded-2xl bg-orange-50 p-4 text-orange-800"><span class="block text-xs font-bold uppercase text-orange-500">Số lượng</span>${job.quantity} suất</div>
      <div class="rounded-2xl bg-blue-50 p-4 text-blue-800"><span class="block text-xs font-bold uppercase text-blue-500">Hạn nộp</span>${formatDate(job.deadline)}</div>
    </div>
    <div class="mt-6 inline-flex items-center gap-2 font-bold text-blue-700">Xem chương trình <span class="transition-transform group-hover:translate-x-1">-&gt;</span></div>
  </a>
`

const listPage = async (c: Context<OrdersEnv>) => {
  const filters = {
    country: c.req.query('country') || undefined,
    category: c.req.query('category') || undefined
  }
  const jobs = await getMarketplaceJobs(c, filters)
  const countries = Array.from(new Set(jobs.map((job) => job.destinationCountry))).sort()
  const categories = Array.from(new Set(jobs.map((job) => job.category))).sort()

  const content = html`
    <section class="relative overflow-hidden bg-slate-950 pt-28 text-white">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(14,165,233,0.35),transparent_32%),radial-gradient(circle_at_85%_10%,rgba(245,158,11,0.25),transparent_28%)]"></div>
      <div class="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <p class="text-sm font-black uppercase tracking-[0.35em] text-yellow-300">Global program marketplace</p>
        <div class="mt-5 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-end">
          <div>
            <h1 class="text-4xl font-black leading-tight md:text-6xl">Chương trình du học, việc làm và định cư đang mở</h1>
            <p class="mt-5 max-w-3xl text-lg text-slate-300">Marketplace công khai cho các chương trình đã published: du học nghề Đức, đơn Nhật/Hàn/Đài Loan, du học Canada/Mỹ/Úc và việc làm tay nghề.</p>
          </div>
          <div class="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div class="text-4xl font-black text-yellow-300">${jobs.length}</div>
            <div class="mt-1 text-slate-200">chương trình phù hợp bộ lọc hiện tại</div>
          </div>
        </div>
        <div class="mt-8 flex flex-wrap gap-2">
          ${mobilityMarkets.slice(0, 7).map((market) => html`<a href="/chuong-trinh?country=${market.id}" class="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-slate-100 hover:bg-white/15">${market.name}</a>`)}
        </div>
      </div>
    </section>

    <section class="bg-slate-50 py-14">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <form class="mb-8 grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_1fr_auto]">
          <select name="country" class="rounded-2xl border border-slate-200 px-4 py-3" aria-label="Lọc quốc gia">
            <option value="">Tất cả quốc gia</option>
            ${countries.map((country) => html`<option value="${country}" ${filters.country === country ? 'selected' : ''}>${countryLabels[country] || country}</option>`)}
          </select>
          <select name="category" class="rounded-2xl border border-slate-200 px-4 py-3" aria-label="Lọc ngành">
            <option value="">Tất cả ngành</option>
            ${categories.map((category) => html`<option value="${category}" ${filters.category === category ? 'selected' : ''}>${categoryLabels[category] || category}</option>`)}
          </select>
          <button class="rounded-2xl bg-slate-950 px-6 py-3 font-bold text-white hover:bg-blue-700" type="submit">Lọc chương trình</button>
        </form>

        <div class="grid gap-6 lg:grid-cols-2">
          ${jobs.length ? jobs.map(jobCard) : html`<div class="rounded-3xl bg-white p-10 text-center text-slate-600 shadow-sm lg:col-span-2">Chưa có chương trình phù hợp. Hãy thử bỏ bộ lọc hoặc quay lại sau.</div>`}
        </div>
      </div>
    </section>
  `
  return c.html(baseLayout(content, 'Chương trình du học, việc làm và định cư - NgheDuc Global'))
}

app.get('/orders', listPage)
app.get('/chuong-trinh', listPage)

const detailPage = async (c: Context<OrdersEnv>) => {
  const jobs = await getMarketplaceJobs(c)
  const job = jobs.find((item) => item.slug === c.req.param('slug'))
  if (!job) return c.notFound()

  const content = html`
    <section class="bg-slate-950 pt-28 text-white">
      <div class="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <a href="/chuong-trinh" class="text-sm font-bold text-yellow-300 hover:text-yellow-200">&lt;- Tất cả chương trình</a>
        <div class="mt-6 flex flex-wrap gap-2 text-xs font-black uppercase tracking-[0.2em] text-blue-200">
          <span class="rounded-full bg-white/10 px-4 py-2">${countryLabels[job.destinationCountry] || job.destinationCountry}</span>
          <span class="rounded-full bg-white/10 px-4 py-2">${categoryLabels[job.category] || job.category}</span>
          <span class="rounded-full bg-white/10 px-4 py-2">${pathwayHint(job.destinationCountry)}</span>
          <span class="rounded-full bg-emerald-400 px-4 py-2 text-slate-950">Published</span>
        </div>
        <h1 class="mt-6 text-4xl font-black leading-tight md:text-6xl">${job.title}</h1>
        <p class="mt-5 text-xl text-slate-300">${job.destinationCity || job.locationGermany} · hạn nộp ${formatDate(job.deadline)}</p>
      </div>
    </section>

    <section class="bg-white py-14">
      <div class="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
        <div class="space-y-6">
          <article class="rounded-3xl border border-slate-200 p-6">
            <h2 class="text-2xl font-black text-slate-950">Điều kiện ứng viên</h2>
            <p class="mt-4 leading-8 text-slate-700">${job.requirements}</p>
          </article>
          <article class="rounded-3xl border border-slate-200 p-6">
            <h2 class="text-2xl font-black text-slate-950">Quyền lợi / giá trị chương trình</h2>
            <p class="mt-4 leading-8 text-slate-700">${job.benefits}</p>
          </article>
        </div>
        <aside class="h-fit rounded-3xl bg-slate-50 p-6 shadow-sm">
          <h2 class="text-xl font-black text-slate-950">Thông tin nhanh</h2>
          <dl class="mt-5 space-y-4 text-sm">
            <div><dt class="font-bold text-slate-500">Thu nhập / hỗ trợ tài chính</dt><dd class="mt-1 text-lg font-black text-emerald-700">${job.salaryRange}</dd></div>
            <div><dt class="font-bold text-slate-500">Số lượng</dt><dd class="mt-1 font-bold text-slate-900">${job.quantity} suất</dd></div>
            <div><dt class="font-bold text-slate-500">Địa điểm</dt><dd class="mt-1 font-bold text-slate-900">${job.destinationCity || job.locationGermany}</dd></div>
            <div><dt class="font-bold text-slate-500">Hạn nộp</dt><dd class="mt-1 font-bold text-slate-900">${formatDate(job.deadline)}</dd></div>
          </dl>
          <a href="/dang-ky?career=${job.category}&job=${job.slug}&market=${job.destinationCountry}" class="mt-6 block rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 px-5 py-4 text-center font-black text-slate-950 hover:shadow-lg">Kiểm tra phù hợp chương trình này</a>
        </aside>
      </div>
    </section>
  `
  return c.html(baseLayout(content, `${job.title} - NgheDuc Global`))
}

app.get('/orders/:slug', detailPage)
app.get('/chuong-trinh/:slug', detailPage)

export default app
