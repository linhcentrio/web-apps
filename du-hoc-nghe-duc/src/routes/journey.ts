import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { journeySteps } from '../data/site'
import { marketBySlug, mobilityMarkets, mobilityPathways, pathwayBySlug } from '../data/markets'
import { baseLayout } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

const marketLabel = (id: string) => mobilityMarkets.find((market) => market.id === id)?.name || id

app.get('/lo-trinh', (c) => {
  const content = html`
    <section class="bg-slate-950 pt-28 text-white">
      <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <p class="text-sm font-black uppercase tracking-[0.35em] text-yellow-300">Pathway design</p>
        <h1 class="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">Chọn đúng lộ trình trước khi chọn trường, job hoặc quốc gia</h1>
        <p class="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Một hồ sơ có thể có nhiều hướng đi. So sánh du học, du học nghề, xuất khẩu lao động, việc làm tay nghề và định cư để tránh chọn sai thị trường.</p>
      </div>
    </section>
    <section class="bg-slate-50 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          ${mobilityPathways.map((pathway) => html`
            <a href="/lo-trinh/${pathway.slug}" class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${pathway.accent} text-xl text-white"><i class="fas fa-${pathway.icon}"></i></div>
              <h2 class="mt-5 text-2xl font-black text-slate-950">${pathway.name}</h2>
              <p class="mt-3 text-sm leading-6 text-slate-600">${pathway.summary}</p>
              <div class="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600"><strong class="text-slate-950">Chi phí:</strong> ${pathway.costRange}</div>
              <div class="mt-3 text-sm font-bold text-blue-700">${pathway.timeline}</div>
            </a>
          `)}
        </div>
      </div>
    </section>
    <section class="bg-white py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="text-center text-3xl font-black text-slate-950 sm:text-5xl">Quy trình xử lý hồ sơ chuẩn</h2>
        <div class="mt-10 grid gap-5 md:grid-cols-5">
          ${journeySteps.map((step) => html`
            <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div class="text-3xl">${step.icon}</div>
              <div class="mt-4 text-xs font-black uppercase tracking-[0.2em] text-blue-600">Bước ${step.step}</div>
              <h3 class="mt-2 text-lg font-black text-slate-950">${step.title}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-600">${step.description}</p>
            </div>
          `)}
        </div>
      </div>
    </section>
  `
  return c.html(baseLayout(content, 'Lộ trình du học, XKLĐ, tay nghề và định cư - NgheDuc Global'))
})

app.get('/lo-trinh/:slug', (c) => {
  const pathway = pathwayBySlug(c.req.param('slug'))
  if (!pathway) return c.notFound()
  const relatedMarkets = pathway.markets.map((id) => marketBySlug(id)).filter(Boolean)
  const content = html`
    <section class="relative overflow-hidden bg-slate-950 pt-28 text-white">
      <div class="absolute inset-0 bg-gradient-to-br ${pathway.accent} opacity-30"></div>
      <div class="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <a href="/lo-trinh" class="text-sm font-bold text-yellow-300 hover:text-yellow-200">&lt;- Tất cả lộ trình</a>
        <div class="mt-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15 text-2xl backdrop-blur"><i class="fas fa-${pathway.icon}"></i></div>
        <h1 class="mt-6 text-4xl font-black leading-tight md:text-6xl">${pathway.name}</h1>
        <p class="mt-6 max-w-4xl text-xl leading-9 text-slate-200">${pathway.summary}</p>
      </div>
    </section>
    <section class="bg-white py-16">
      <div class="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <div class="space-y-8">
          <article class="rounded-3xl border border-slate-200 p-7 shadow-sm">
            <h2 class="text-2xl font-black text-slate-950">Phù hợp với nhóm hồ sơ</h2>
            <div class="mt-5 grid gap-3 sm:grid-cols-2">
              ${pathway.suitableFor.map((item) => html`<div class="rounded-2xl bg-slate-50 p-4 font-semibold text-slate-700">${item}</div>`)}
            </div>
          </article>
          <article class="rounded-3xl border border-slate-200 p-7 shadow-sm">
            <h2 class="text-2xl font-black text-slate-950">Thị trường nên so sánh</h2>
            <div class="mt-5 grid gap-4 md:grid-cols-2">
              ${relatedMarkets.map((market) => market && html`
                <a href="/thi-truong/${market.slug}" class="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-300 hover:shadow-lg">
                  <div class="text-xs font-black uppercase tracking-[0.2em] text-slate-400">${market.region}</div>
                  <h3 class="mt-2 text-xl font-black text-slate-950">${market.name}</h3>
                  <p class="mt-2 text-sm leading-6 text-slate-600">${market.summary}</p>
                </a>
              `)}
            </div>
          </article>
          <article class="rounded-3xl border border-slate-200 p-7 shadow-sm">
            <h2 class="text-2xl font-black text-slate-950">Checklist quyết định</h2>
            <ul class="mt-5 space-y-3 leading-7 text-slate-600">
              <li><strong class="text-slate-950">Ngân sách:</strong> ${pathway.costRange}; cần tính cả học phí, sinh hoạt, chứng minh tài chính, phí hồ sơ và quỹ dự phòng.</li>
              <li><strong class="text-slate-950">Timeline:</strong> ${pathway.timeline}; thị trường cần học ngoại ngữ dài hơn phải lên kế hoạch sớm.</li>
              <li><strong class="text-slate-950">Mục tiêu sau khi đi:</strong> xác định học tiếp, làm việc, tích lũy tài chính hay định cư trước khi chọn chương trình.</li>
              <li><strong class="text-slate-950">Rủi ro:</strong> kiểm tra điều kiện visa, hợp đồng, trường/nhà tuyển dụng và khả năng chuyển đổi visa.</li>
            </ul>
          </article>
        </div>
        <aside class="h-fit rounded-3xl bg-slate-50 p-7 shadow-sm">
          <h2 class="text-xl font-black text-slate-950">Thông tin nhanh</h2>
          <dl class="mt-5 space-y-4 text-sm">
            <div><dt class="font-bold text-slate-500">Thị trường</dt><dd class="mt-1 font-black text-slate-950">${pathway.markets.map(marketLabel).join(', ')}</dd></div>
            <div><dt class="font-bold text-slate-500">Chi phí</dt><dd class="mt-1 font-black text-emerald-700">${pathway.costRange}</dd></div>
            <div><dt class="font-bold text-slate-500">Timeline</dt><dd class="mt-1 font-black text-blue-700">${pathway.timeline}</dd></div>
          </dl>
          <a href="/career-quiz?pathway=${pathway.id}" class="mt-6 block rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 px-5 py-4 text-center font-black text-slate-950 hover:shadow-lg">Làm quiz lộ trình này</a>
          <a href="/chuong-trinh" class="mt-3 block rounded-2xl border border-slate-300 px-5 py-4 text-center font-bold text-slate-800 hover:border-blue-500 hover:text-blue-700">Xem chương trình phù hợp</a>
        </aside>
      </div>
    </section>
  `
  return c.html(baseLayout(content, `${pathway.name} - NgheDuc Global`))
})

export default app
