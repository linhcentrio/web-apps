import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { marketBySlug, mobilityMarkets, mobilityPathways } from '../data/markets'
import { baseLayout } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

const pathwayName = (id: string) => mobilityPathways.find((pathway) => pathway.id === id)?.name || id

app.get('/thi-truong', (c) => {
  const content = html`
    <section class="bg-slate-950 pt-28 text-white">
      <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <p class="text-sm font-black uppercase tracking-[0.35em] text-yellow-300">Market intelligence</p>
        <h1 class="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">Chọn thị trường theo hồ sơ, ngân sách và mục tiêu dài hạn</h1>
        <p class="mt-6 max-w-3xl text-lg leading-8 text-slate-300">So sánh nhanh các thị trường du học, xuất khẩu lao động, việc làm tay nghề và định cư. Mỗi card là một điểm bắt đầu để counselor xây dựng lộ trình cá nhân hóa.</p>
      </div>
    </section>
    <section class="bg-slate-50 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          ${mobilityMarkets.map((market) => html`
            <a href="/thi-truong/${market.slug}" class="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div class="h-2 bg-gradient-to-r ${market.accent}"></div>
              <div class="p-7">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <div class="text-xs font-black uppercase tracking-[0.2em] text-slate-400">${market.region}</div>
                    <h2 class="mt-2 text-3xl font-black text-slate-950 group-hover:text-blue-700">${market.name}</h2>
                  </div>
                  <span class="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-black text-slate-700">${market.flag}</span>
                </div>
                <p class="mt-4 leading-7 text-slate-600">${market.summary}</p>
                <div class="mt-6 flex flex-wrap gap-2">
                  ${market.pathways.map((pathway) => html`<span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">${pathwayName(pathway)}</span>`)}
                </div>
                <dl class="mt-6 grid gap-3 text-sm text-slate-600">
                  <div><dt class="font-bold text-slate-950">Chi phí</dt><dd>${market.costRange}</dd></div>
                  <div><dt class="font-bold text-slate-950">Timeline</dt><dd>${market.timeline}</dd></div>
                  <div><dt class="font-bold text-slate-950">Định cư</dt><dd>${market.settlement}</dd></div>
                </dl>
              </div>
            </a>
          `)}
        </div>
      </div>
    </section>
  `
  return c.html(baseLayout(content, 'Thị trường du học, việc làm và định cư - NgheDuc Global'))
})

app.get('/thi-truong/:slug', (c) => {
  const market = marketBySlug(c.req.param('slug'))
  if (!market) return c.notFound()
  const relatedPathways = mobilityPathways.filter((pathway) => market.pathways.includes(pathway.id))
  const content = html`
    <section class="relative overflow-hidden bg-slate-950 pt-28 text-white">
      <div class="absolute inset-0 bg-gradient-to-br ${market.accent} opacity-30"></div>
      <div class="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <a href="/thi-truong" class="text-sm font-bold text-yellow-300 hover:text-yellow-200">&lt;- Tất cả thị trường</a>
        <div class="mt-6 inline-flex rounded-2xl bg-white/10 px-4 py-2 text-sm font-black uppercase tracking-[0.2em] backdrop-blur">${market.region} · ${market.flag}</div>
        <h1 class="mt-6 text-4xl font-black leading-tight md:text-6xl">${market.name}: lộ trình học, làm và định cư</h1>
        <p class="mt-6 max-w-4xl text-xl leading-9 text-slate-200">${market.summary}</p>
      </div>
    </section>
    <section class="bg-white py-16">
      <div class="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <div class="space-y-8">
          <article class="rounded-3xl border border-slate-200 p-7 shadow-sm">
            <h2 class="text-2xl font-black text-slate-950">Phù hợp với ai?</h2>
            <div class="mt-5 grid gap-3 sm:grid-cols-2">
              ${market.bestFor.map((item) => html`<div class="rounded-2xl bg-slate-50 p-4 font-semibold text-slate-700">${item}</div>`)}
            </div>
          </article>
          <article class="rounded-3xl border border-slate-200 p-7 shadow-sm">
            <h2 class="text-2xl font-black text-slate-950">Lộ trình khả dụng</h2>
            <div class="mt-5 grid gap-4 md:grid-cols-2">
              ${relatedPathways.map((pathway) => html`
                <a href="/lo-trinh/${pathway.slug}" class="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-300 hover:shadow-lg">
                  <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${pathway.accent} text-white"><i class="fas fa-${pathway.icon}"></i></div>
                  <h3 class="mt-4 text-xl font-black text-slate-950">${pathway.name}</h3>
                  <p class="mt-2 text-sm leading-6 text-slate-600">${pathway.summary}</p>
                </a>
              `)}
            </div>
          </article>
          <article class="rounded-3xl border border-slate-200 p-7 shadow-sm">
            <h2 class="text-2xl font-black text-slate-950">Rủi ro cần kiểm tra trước khi nộp</h2>
            <ul class="mt-5 space-y-3 leading-7 text-slate-600">
              <li><strong class="text-slate-950">Tài chính:</strong> ngân sách phải khớp học phí, phí dịch vụ, sinh hoạt, chứng minh tài chính hoặc chi phí xuất cảnh.</li>
              <li><strong class="text-slate-950">Ngôn ngữ:</strong> ${market.languages.join(', ')} là yếu tố quyết định timeline và tỷ lệ đậu.</li>
              <li><strong class="text-slate-950">Visa:</strong> cần chứng minh mục tiêu rõ, giấy tờ nhất quán và kế hoạch sau khi đến nước sở tại.</li>
              <li><strong class="text-slate-950">Định cư:</strong> không nên cam kết tuyệt đối; phải bám theo ngành, visa, thu nhập và luật hiện hành.</li>
            </ul>
          </article>
        </div>
        <aside class="h-fit rounded-3xl bg-slate-50 p-7 shadow-sm">
          <h2 class="text-xl font-black text-slate-950">Thông tin nhanh</h2>
          <dl class="mt-5 space-y-4 text-sm">
            <div><dt class="font-bold text-slate-500">Ngôn ngữ</dt><dd class="mt-1 font-black text-slate-950">${market.languages.join(', ')}</dd></div>
            <div><dt class="font-bold text-slate-500">Tiền tệ</dt><dd class="mt-1 font-black text-slate-950">${market.currency}</dd></div>
            <div><dt class="font-bold text-slate-500">Chi phí tham khảo</dt><dd class="mt-1 font-black text-emerald-700">${market.costRange}</dd></div>
            <div><dt class="font-bold text-slate-500">Timeline</dt><dd class="mt-1 font-black text-blue-700">${market.timeline}</dd></div>
          </dl>
          <a href="/dang-ky?market=${market.id}" class="mt-6 block rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 px-5 py-4 text-center font-black text-slate-950 hover:shadow-lg">Kiểm tra hồ sơ thị trường này</a>
          <a href="/chuong-trinh?country=${market.id}" class="mt-3 block rounded-2xl border border-slate-300 px-5 py-4 text-center font-bold text-slate-800 hover:border-blue-500 hover:text-blue-700">Xem chương trình liên quan</a>
        </aside>
      </div>
    </section>
  `
  return c.html(baseLayout(content, `${market.name} - Du học, việc làm và định cư - NgheDuc Global`))
})

export default app
