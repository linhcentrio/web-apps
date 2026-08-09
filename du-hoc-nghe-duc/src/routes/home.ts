import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { siteConfig, journeySteps, faqItems } from '../data/site'
import { careerFields } from '../data/careers'
import { mobilityMarkets, mobilityPathways } from '../data/markets'
import { baseLayout } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

const marketCards = mobilityMarkets.slice(0, 6)
const pathwayCards = mobilityPathways

app.get('/', (c) => {
  const heroSection = html`
    <section class="relative overflow-hidden bg-slate-950 pt-28 text-white">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(37,99,235,0.45),transparent_30%),radial-gradient(circle_at_90%_10%,rgba(245,158,11,0.25),transparent_28%),radial-gradient(circle_at_60%_90%,rgba(16,185,129,0.25),transparent_30%)]"></div>
      <div class="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8">
        <div>
          <div class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-cyan-100 backdrop-blur">
            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
            Tư vấn đa thị trường bằng AI + counselor
          </div>
          <h1 class="mt-8 text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
            Tìm lộ trình du học, việc làm và định cư quốc tế phù hợp với hồ sơ của bạn
          </h1>
          <p class="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            So sánh Đức, Nhật, Hàn, Đài Loan, Canada, Mỹ và Úc theo chi phí, điều kiện, thời gian xử lý, cơ hội việc làm và định cư. Một nền tảng cho ứng viên, phụ huynh và agency.
          </p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/career-quiz" class="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 px-7 py-4 font-black text-slate-950 shadow-lg shadow-orange-500/20 hover:scale-[1.02] transition">Kiểm tra hồ sơ miễn phí</a>
            <a href="/chuong-trinh" class="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur hover:bg-white/15 transition">Xem chương trình đang mở</a>
          </div>
          <div class="mt-10 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            ${[
              { value: siteConfig.stats.students, label: 'Hồ sơ đã tư vấn' },
              { value: '7+', label: 'Thị trường' },
              { value: '5', label: 'Lộ trình chính' },
              { value: siteConfig.stats.partners, label: 'Đối tác/đơn vị' }
            ].map((item) => html`<div class="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"><div class="text-2xl font-black text-yellow-300">${item.value}</div><div class="mt-1 text-slate-300">${item.label}</div></div>`)}
          </div>
        </div>
        <div class="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
          <div class="rounded-[1.5rem] bg-white p-5 text-slate-950">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-sm font-black uppercase tracking-[0.2em] text-blue-600">Market matcher</p>
                <h2 class="mt-2 text-2xl font-black">Chọn nhanh theo mục tiêu</h2>
              </div>
              <div class="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white">AI</div>
            </div>
            <div class="mt-5 grid gap-3">
              ${pathwayCards.map((pathway) => html`
                <a href="/lo-trinh/${pathway.slug}" class="group rounded-2xl border border-slate-200 p-4 transition hover:border-blue-300 hover:shadow-lg">
                  <div class="flex items-start gap-3">
                    <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${pathway.accent} text-white"><i class="fas fa-${pathway.icon}"></i></div>
                    <div>
                      <div class="font-black text-slate-950 group-hover:text-blue-700">${pathway.name}</div>
                      <div class="mt-1 text-sm leading-6 text-slate-600">${pathway.summary}</div>
                    </div>
                  </div>
                </a>
              `)}
            </div>
          </div>
        </div>
      </div>
    </section>
  `

  const marketsSection = html`
    <section class="bg-white py-20" id="thi-truong">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span class="text-sm font-black uppercase tracking-[0.25em] text-blue-600">Thị trường</span>
            <h2 class="mt-3 text-3xl font-black text-slate-950 sm:text-5xl">So sánh nước đi theo hồ sơ thật</h2>
            <p class="mt-4 max-w-3xl text-lg leading-8 text-slate-600">Mỗi quốc gia có điều kiện, chi phí, ngôn ngữ và cơ hội định cư khác nhau. Bắt đầu từ thị trường phù hợp nhất với năng lực hiện tại.</p>
          </div>
          <a href="/thi-truong" class="inline-flex rounded-2xl border border-slate-300 px-5 py-3 font-bold text-slate-800 hover:border-blue-500 hover:text-blue-700">Xem tất cả thị trường</a>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          ${marketCards.map((market) => html`
            <a href="/thi-truong/${market.slug}" class="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div class="h-2 bg-gradient-to-r ${market.accent}"></div>
              <div class="p-6">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <div class="text-xs font-black uppercase tracking-[0.2em] text-slate-400">${market.region}</div>
                    <h3 class="mt-2 text-2xl font-black text-slate-950 group-hover:text-blue-700">${market.name}</h3>
                  </div>
                  <span class="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-black text-slate-700">${market.flag}</span>
                </div>
                <p class="mt-4 leading-7 text-slate-600">${market.summary}</p>
                <div class="mt-5 grid gap-2 text-sm text-slate-600">
                  <div><span class="font-bold text-slate-950">Chi phí:</span> ${market.costRange}</div>
                  <div><span class="font-bold text-slate-950">Thời gian:</span> ${market.timeline}</div>
                  <div><span class="font-bold text-slate-950">Ngôn ngữ:</span> ${market.languages.join(', ')}</div>
                </div>
              </div>
            </a>
          `)}
        </div>
      </div>
    </section>
  `

  const pathwaysSection = html`
    <section class="bg-slate-50 py-20" id="lo-trinh">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <span class="text-sm font-black uppercase tracking-[0.25em] text-emerald-600">Lộ trình</span>
          <h2 class="mt-3 text-3xl font-black text-slate-950 sm:text-5xl">Không chỉ chọn nước, hãy chọn đúng đường đi</h2>
          <p class="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">Một hồ sơ có thể phù hợp du học ở Canada, XKLĐ tại Nhật, hoặc du học nghề Đức. So sánh theo mục tiêu trước khi nộp hồ sơ.</p>
        </div>
        <div class="mt-10 grid gap-5 lg:grid-cols-5">
          ${pathwayCards.map((pathway) => html`
            <a href="/lo-trinh/${pathway.slug}" class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${pathway.accent} text-white"><i class="fas fa-${pathway.icon}"></i></div>
              <h3 class="mt-5 text-xl font-black text-slate-950">${pathway.shortName}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-600">${pathway.summary}</p>
              <div class="mt-4 text-sm font-bold text-blue-700">${pathway.timeline}</div>
            </a>
          `)}
        </div>
      </div>
    </section>
  `

  const careersSection = html`
    <section class="bg-white py-20" id="nganh-nghe">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <span class="text-sm font-black uppercase tracking-[0.25em] text-orange-600">Ngành nghề</span>
            <h2 class="mt-3 text-3xl font-black text-slate-950 sm:text-5xl">Từ ngành nghề đến quốc gia phù hợp</h2>
            <p class="mt-5 text-lg leading-8 text-slate-600">Điều dưỡng có thể đi Đức/Nhật/Canada; cơ khí có thể phù hợp Đức/Hàn/Nhật; hospitality có nhiều lựa chọn du học và việc làm. Website mới đặt ngành nghề trong bối cảnh đa thị trường.</p>
            <a href="/nganh-nghe" class="mt-6 inline-flex rounded-2xl bg-slate-950 px-6 py-3 font-bold text-white hover:bg-blue-700">Xem ngành nghề</a>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            ${careerFields.slice(0, 6).map((career) => html`
              <a href="/nganh-nghe/${career.id}" class="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-300 hover:bg-white hover:shadow-lg">
                <div class="text-3xl">${career.icon}</div>
                <h3 class="mt-3 text-lg font-black text-slate-950">${career.name}</h3>
                <p class="mt-2 text-sm leading-6 text-slate-600">${career.description}</p>
              </a>
            `)}
          </div>
        </div>
      </div>
    </section>
  `

  const processSection = html`
    <section class="bg-slate-950 py-20 text-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <span class="text-sm font-black uppercase tracking-[0.25em] text-yellow-300">Quy trình</span>
          <h2 class="mt-3 text-3xl font-black sm:text-5xl">Một pipeline cho mọi thị trường</h2>
        </div>
        <div class="mt-12 grid gap-5 md:grid-cols-5">
          ${journeySteps.map((step) => html`
            <div class="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <div class="text-3xl">${step.icon}</div>
              <div class="mt-4 text-sm font-black uppercase tracking-[0.2em] text-yellow-300">Bước ${step.step}</div>
              <h3 class="mt-2 text-xl font-black">${step.title}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-300">${step.description}</p>
              <div class="mt-4 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-slate-200">${step.duration}</div>
            </div>
          `)}
        </div>
      </div>
    </section>
  `

  const faqSection = html`
    <section class="bg-gray-50 py-20" id="faq">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 text-center">
          <span class="text-sm font-black uppercase tracking-[0.25em] text-green-600">FAQ</span>
          <h2 class="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">Câu hỏi thường gặp</h2>
        </div>
        <div class="space-y-4">
          ${faqItems.map((faq, index) => html`
            <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button class="faq-toggle flex w-full items-center justify-between p-5 text-left transition hover:bg-slate-50" data-index="${index}">
                <span class="font-bold text-slate-950">${faq.question}</span>
                <i class="fas fa-chevron-down text-slate-400 transition-transform faq-icon"></i>
              </button>
              <div class="faq-content hidden px-5 pb-5 leading-7 text-slate-600">${faq.answer}</div>
            </div>
          `)}
        </div>
      </div>
    </section>
  `

  const contactSection = html`
    <section class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-20" id="lien-he">
      <div class="mx-auto max-w-4xl px-4 text-center text-white sm:px-6 lg:px-8">
        <h2 class="text-3xl font-black sm:text-5xl">Bắt đầu bằng kiểm tra hồ sơ</h2>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-white/90">Để lại thông tin, counselor sẽ đánh giá hồ sơ và đề xuất thị trường/lộ trình phù hợp nhất.</p>
        <form id="contact-form" class="mx-auto mt-8 max-w-lg rounded-3xl bg-white p-8 text-left shadow-2xl">
          <div class="space-y-4">
            <input type="hidden" name="source" value="global_homepage">
            <label class="block text-sm font-bold text-slate-700">Họ và tên *<input type="text" name="name" required class="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none" placeholder="Nhập họ và tên"></label>
            <label class="block text-sm font-bold text-slate-700">Số điện thoại/Zalo *<input type="tel" name="phone" required class="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none" placeholder="Nhập số điện thoại"></label>
            <label class="block text-sm font-bold text-slate-700">Email<input type="email" name="email" class="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none" placeholder="Nhập email"></label>
            <label class="block text-sm font-bold text-slate-700">Mục tiêu quan tâm<select name="career" class="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none"><option value="">Chọn mục tiêu</option>${pathwayCards.map((pathway) => html`<option value="${pathway.id}">${pathway.name}</option>`)}</select></label>
            <label class="block text-sm font-bold text-slate-700">Thị trường/ngành mong muốn<textarea name="message" rows="3" class="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none" placeholder="Ví dụ: muốn đi Nhật ngành cơ khí, ngân sách 150 triệu..."></textarea></label>
            <button type="submit" class="w-full rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 py-4 font-black text-slate-950 transition hover:shadow-lg">Gửi hồ sơ tư vấn</button>
          </div>
          <p id="form-message" class="mt-4 hidden text-center text-sm"></p>
        </form>
      </div>
    </section>
  `

  return c.html(baseLayout(`${heroSection}${marketsSection}${pathwaysSection}${careersSection}${processSection}${faqSection}${contactSection}`, 'NgheDuc Global - Du học, xuất khẩu lao động và định cư quốc tế'))
})

export default app
