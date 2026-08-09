import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { mobilityMarkets, mobilityPathways } from '../data/markets'
import { baseLayout, images } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

app.get('/career-quiz', (c) => {
  const content = html`
    <section class="relative overflow-hidden bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-950 pb-20 pt-28 text-white">
      <div class="absolute inset-0 bg-cover bg-center opacity-15" style="background-image: url('${images.careerQuizCover}');"></div>
      <div class="absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"></div>
      <div class="absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-yellow-300/20 blur-3xl"></div>
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div>
            <span class="inline-flex rounded-full border border-yellow-300/30 bg-yellow-400/20 px-4 py-2 text-sm font-bold text-yellow-200">AI eligibility quiz + counselor review</span>
            <h1 class="mt-6 text-4xl font-black leading-tight sm:text-6xl">Tìm nước đi và lộ trình phù hợp trong 3 phút</h1>
            <p class="mt-6 max-w-3xl text-lg leading-8 text-blue-100">Trả lời nhanh về tuổi, học vấn, ngoại ngữ, ngân sách, kinh nghiệm và mục tiêu. Hệ thống đề xuất thị trường, lộ trình và ngành nên ưu tiên.</p>
            <div class="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#quiz-container" class="rounded-2xl bg-yellow-400 px-7 py-4 text-center font-black text-slate-950 transition hover:bg-yellow-300">Bắt đầu quiz</a>
              <a href="/thi-truong" class="rounded-2xl border border-white/25 px-7 py-4 text-center font-bold text-white transition hover:bg-white/10">So sánh thị trường</a>
            </div>
            <div class="mt-8 flex flex-wrap gap-2">
              ${mobilityMarkets.slice(0, 6).map((market) => html`<span class="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-blue-100">${market.name}</span>`)}
            </div>
          </div>
          <div class="rounded-[2rem] border border-white/15 bg-white p-6 text-slate-950 shadow-2xl">
            <div id="quiz-container">
              <div class="mb-5 flex items-center justify-between gap-4">
                <div>
                  <div class="text-sm font-black uppercase tracking-[0.2em] text-blue-600">Câu <span id="current-q">1</span></div>
                  <h2 class="mt-1 text-2xl font-black">Hồ sơ nhanh</h2>
                </div>
                <div class="text-right text-sm font-bold text-slate-500"><span id="progress-percent">0%</span></div>
              </div>
              <div class="mb-6 h-3 overflow-hidden rounded-full bg-slate-100">
                <div id="progress-bar" class="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all" style="width: 0%"></div>
              </div>
              <div id="quiz-question"></div>
              <div class="mt-6 flex justify-between gap-3">
                <button id="quiz-prev" class="rounded-2xl border border-slate-300 px-5 py-3 font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40" type="button">Quay lại</button>
                <button id="quiz-next" class="rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40" type="button">Tiếp theo</button>
              </div>
            </div>
            <div id="quiz-result" class="hidden">
              <div class="rounded-3xl bg-gradient-to-br from-blue-600 to-emerald-600 p-6 text-white">
                <p class="text-sm font-black uppercase tracking-[0.2em] text-blue-100">Kết quả đề xuất</p>
                <h2 id="result-career" class="mt-3 text-3xl font-black"></h2>
                <div id="result-description" class="mt-5 leading-7 text-blue-50"></div>
              </div>
              <div class="mt-5 grid gap-3 sm:grid-cols-2">
                <a id="result-market-link" href="/thi-truong" class="rounded-2xl border border-slate-200 p-4 font-bold text-slate-800 hover:border-blue-400">Xem thị trường</a>
                <a id="result-program-link" href="/chuong-trinh" class="rounded-2xl bg-slate-950 p-4 text-center font-bold text-white hover:bg-blue-700">Xem chương trình</a>
              </div>
              <a href="/dang-ky" class="mt-4 block rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 px-5 py-4 text-center font-black text-slate-950">Gửi hồ sơ cho counselor kiểm tra</a>
            </div>
            <p class="mt-5 text-xs leading-5 text-slate-500">Kết quả quiz là gợi ý ban đầu. Điều kiện visa, trường/job, tài chính và luật từng nước cần được counselor xác minh trước khi nộp hồ sơ.</p>
          </div>
        </div>
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          ${mobilityPathways.map((pathway) => html`
            <a href="/lo-trinh/${pathway.slug}" class="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur transition hover:bg-white/15">
              <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${pathway.accent} text-white"><i class="fas fa-${pathway.icon}"></i></div>
              <h2 class="mt-4 text-xl font-black">${pathway.shortName}</h2>
              <p class="mt-2 text-sm leading-6 text-blue-100">${pathway.summary}</p>
            </a>
          `)}
        </div>
      </div>
    </section>
  `
  return c.html(baseLayout(content, 'Quiz chọn thị trường và lộ trình - NgheDuc Global'))
})

export default app
