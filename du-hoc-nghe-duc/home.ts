import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { siteConfig, journeySteps, faqItems } from '../data/site'
import { careerFields } from '../data/careers'
import { baseLayout, images } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

// Home Page
app.get('/', (c) => {
    const heroSection = html`
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div class="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950">
            <div class="absolute inset-0 opacity-40">
                <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-600 via-transparent to-transparent"></div>
                <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-600 via-transparent to-transparent"></div>
            </div>
            <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-pulse"></div>
            <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-25 animate-pulse"></div>
            <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
            <div class="absolute inset-0 bg-cover bg-center opacity-20" style="background-image: url('${images.hero}');"></div>
        </div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div class="text-white text-center lg:text-left">
                    <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-5 py-2.5 mb-8 border border-white/20 shadow-lg animate-fade-in-up">
                        <span class="relative flex h-2.5 w-2.5">
                            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400"></span>
                        </span>
                        <span class="text-sm font-medium">Tư vấn 24/7 bởi AI</span>
                    </div>

                    <h1 class="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-8 animate-fade-in-up">
                        Mở cánh cửa
                        <br />
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400">
                            tương lai tại Đức
                        </span>
                    </h1>

                    <p class="text-lg sm:text-xl text-blue-100/90 mb-10 max-w-xl leading-relaxed animate-fade-in-up">
                        Chương trình du học nghề Đức chính thống - <span class="text-yellow-300 font-semibold">Học phí 0đ</span>, lương <span class="text-green-300 font-semibold">25-45 triệu/tháng</span>, cơ hội định cư vĩnh viễn.
                    </p>

                    <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up">
                        <a href="/dang-ky" class="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-gray-900 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:scale-105 transition-all duration-300">
                            <span>Đăng ký tư vấn miễn phí</span>
                            <span class="ml-2">→</span>
                        </a>
                        <a href="/lo-trinh" class="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-2xl backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                            Xem lộ trình
                        </a>
                    </div>

                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14 animate-fade-in-up">
                        ${[
            { value: siteConfig.stats.students, label: "Học viên" },
            { value: siteConfig.stats.successRate, label: "Đậu visa" },
            { value: siteConfig.stats.partners, label: "Đối tác Đức" },
            { value: siteConfig.stats.yearsExperience, label: "Năm kinh nghiệm" }
        ].map(stat => html`
                            <div class="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center lg:text-left">
                                <div class="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">${stat.value}</div>
                                <div class="text-sm text-blue-200">${stat.label}</div>
                            </div>
                        `)}
                    </div>
                </div>

                <div class="relative hidden lg:block animate-fade-in-up">
                    <div class="relative w-full aspect-square max-w-lg mx-auto">
                        <div class="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full opacity-20 blur-2xl animate-pulse"></div>
                        <div class="absolute inset-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"></div>
                            <div class="relative h-full flex flex-col items-center justify-center text-center p-8">
                                <div class="text-8xl mb-6">🇩🇪</div>
                                <h3 class="text-white text-3xl font-bold mb-2">Du học nghề Đức</h3>
                                <p class="text-blue-200 text-lg mb-6">Ausbildung Program</p>
                                <div class="flex gap-3 w-full">
                                    <a href="/lo-trinh" class="flex-1 bg-gradient-to-br from-blue-500/80 to-cyan-500/80 rounded-xl p-3 text-left backdrop-blur-sm hover:from-blue-600/80 hover:to-cyan-600/80 transition-all">
                                        <div class="text-2xl mb-1">🎓</div>
                                        <div class="text-white font-semibold text-sm">Ausbildung</div>
                                        <div class="text-blue-100 text-xs">Cho THPT</div>
                                    </a>
                                    <a href="/lo-trinh" class="flex-1 bg-gradient-to-br from-purple-500/80 to-pink-500/80 rounded-xl p-3 text-left backdrop-blur-sm hover:from-purple-600/80 hover:to-pink-600/80 transition-all">
                                        <div class="text-2xl mb-1">📘</div>
                                        <div class="text-white font-semibold text-sm">Visa §18/2</div>
                                        <div class="text-purple-100 text-xs">Cho Đại học</div>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div class="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-5 py-2.5 rounded-full font-bold shadow-xl shadow-yellow-500/30 animate-bounce">✨ Miễn học phí</div>
                        <div class="absolute -bottom-2 -left-2 bg-gradient-to-r from-green-400 to-emerald-400 text-gray-900 px-5 py-2.5 rounded-full font-bold shadow-xl shadow-green-500/30 animate-bounce" style="animation-delay: 0.5s;">💰 Có lương ngay</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div class="flex flex-col items-center gap-2 text-white/50">
                <span class="text-xs uppercase tracking-widest">Khám phá</span>
                <div class="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
                    <div class="w-1.5 h-3 bg-white/70 rounded-full animate-bounce"></div>
                </div>
            </div>
        </div>
    </section>
  `

    const careersSection = html`
    <section class="py-20 bg-gray-50" id="nganh-nghe">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <span class="text-blue-600 font-semibold text-sm uppercase tracking-wider">Ngành nghề hot</span>
                <h2 class="text-3xl sm:text-4xl font-bold mt-2 mb-4 text-gray-900">Chọn ngành nghề phù hợp với bạn</h2>
                <p class="text-gray-600 text-lg">Nhu cầu tuyển dụng cao tại Đức với mức lương hấp dẫn và cơ hội phát triển dài hạn</p>
            </div>

            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                ${careerFields.map(career => html`
                    <a href="/nganh-nghe/${career.id}" class="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover border border-gray-100">
                        <div class="relative h-40 overflow-hidden">
                            <img src="${career.image}" alt="${career.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                            <span class="absolute top-3 right-3 text-xs font-semibold text-white bg-green-500 px-3 py-1 rounded-full shadow">${career.duration}</span>
                            <div class="absolute bottom-3 left-3 w-12 h-12 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-2xl shadow-lg">
                                ${career.icon}
                            </div>
                        </div>
                        <div class="p-5">
                            <h3 class="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">${career.name}</h3>
                            <p class="text-gray-600 text-sm mb-4">${career.description}</p>
                            <div class="space-y-2 pt-4 border-t border-gray-100">
                                <div class="flex items-center gap-2 text-sm">
                                    <span class="text-green-500">💰</span>
                                    <span class="text-gray-600">Lương: <strong class="text-green-600">${career.salary}</strong></span>
                                </div>
                                <div class="flex items-center gap-2 text-sm">
                                    <span class="text-blue-500">📋</span>
                                    <span class="text-gray-600">${career.requirement}</span>
                                </div>
                            </div>
                            <div class="mt-4 flex items-center gap-2 text-blue-600 font-semibold text-sm group-hover:gap-4 transition-all">
                                <span>Tìm hiểu thêm</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                            </div>
                        </div>
                    </a>
                `)}
            </div>

            <div class="text-center mt-12">
                <a href="/nganh-nghe" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-blue-600 text-blue-600 font-bold hover:bg-blue-600 hover:text-white transition-all">
                    Xem tất cả ngành nghề
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
            </div>
        </div>
    </section>
  `

    const journeySection = html`
    <section class="py-20 bg-white" id="lo-trinh">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <span class="text-purple-600 font-semibold text-sm uppercase tracking-wider">Lộ trình</span>
                <h2 class="text-3xl sm:text-4xl font-bold mt-2 mb-4 text-gray-900">Hành trình sang Đức của bạn</h2>
                <p class="text-gray-600 text-lg">Quy trình rõ ràng, minh bạch - Đồng hành cùng bạn từ A-Z</p>
            </div>

            <div class="relative">
                <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block"></div>
                <div class="space-y-8">
                    ${journeySteps.map(step => html`
                        <div class="relative flex gap-6 items-start">
                            <div class="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg flex-shrink-0">
                                ${step.icon}
                            </div>
                            <div class="flex-1 bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                                <div class="flex flex-wrap items-center gap-3 mb-2">
                                    <h3 class="text-lg font-bold text-gray-900">Bước ${step.step}: ${step.title}</h3>
                                    <span class="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">${step.duration}</span>
                                </div>
                                <p class="text-gray-600">${step.description}</p>
                            </div>
                        </div>
                    `)}
                </div>
            </div>

            <div class="text-center mt-12">
                <a href="/lo-trinh" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:shadow-lg transition-all">
                    Xem chi tiết lộ trình
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
            </div>
        </div>
    </section>
  `

    const faqSection = html`
    <section class="py-20 bg-gray-50" id="faq">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-green-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
                <h2 class="text-3xl sm:text-4xl font-bold mt-2 mb-4 text-gray-900">Câu hỏi thường gặp</h2>
            </div>

            <div class="space-y-4">
                ${faqItems.map((faq, index) => html`
                    <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <button class="faq-toggle w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors" data-index="${index}">
                            <span class="font-semibold text-gray-900">${faq.question}</span>
                            <i class="fas fa-chevron-down text-gray-400 transition-transform faq-icon"></i>
                        </button>
                        <div class="faq-content hidden px-5 pb-5 text-gray-600">${faq.answer}</div>
                    </div>
                `)}
            </div>
        </div>
    </section>
  `

    const contactSection = html`
    <section class="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600" id="lien-he">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h2 class="text-3xl sm:text-4xl font-bold mb-4">Sẵn sàng bắt đầu hành trình?</h2>
            <p class="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Đăng ký ngay để được tư vấn miễn phí và nhận lộ trình cá nhân hóa</p>
            
            <form id="contact-form" class="max-w-lg mx-auto bg-white rounded-2xl p-8 text-left shadow-2xl">
                <div class="space-y-4">
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Họ và tên *</label>
                        <input type="text" name="name" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 text-gray-900" placeholder="Nhập họ và tên" title="Họ và tên của bạn">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Số điện thoại *</label>
                        <input type="tel" name="phone" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 text-gray-900" placeholder="Nhập số điện thoại" title="Số điện thoại liên hệ">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Email</label>
                        <input type="email" name="email" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 text-gray-900" placeholder="Nhập email" title="Địa chỉ email">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Ngành quan tâm</label>
                        <select name="career" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 text-gray-900" title="Chọn ngành nghề quan tâm">
                            <option value="">Chọn ngành</option>
                            ${careerFields.map(career => html`<option value="${career.id}">${career.icon} ${career.name}</option>`)}
                        </select>
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Câu hỏi hoặc ghi chú</label>
                        <textarea name="message" rows="3" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500 text-gray-900" placeholder="Nhập câu hỏi hoặc ghi chú..." title="Ghi chú hoặc câu hỏi"></textarea>
                    </div>
                    <button type="submit" class="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold hover:shadow-lg transition-all">
                        <i class="fas fa-paper-plane mr-2"></i> Đăng ký tư vấn miễn phí
                    </button>
                </div>
                <p id="form-message" class="mt-4 text-center text-sm hidden"></p>
            </form>
        </div>
    </section>
  `

    return c.html(baseLayout(`${heroSection}${careersSection}${journeySection}${faqSection}${contactSection}`, "NgheDuc - Du học nghề Đức | Học phí 0đ, Lương 25-45 triệu/tháng"))
})

export default app
