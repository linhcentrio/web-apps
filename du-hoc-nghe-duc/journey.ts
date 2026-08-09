import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { journeySteps } from '../data/site'
import { baseLayout, images } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

// Lộ trình page
app.get('/lo-trinh', (c) => {
    const content = html`
    <!-- Hero Cover Section -->
    <section class="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            <img src="${images.lotrinhCover}" alt="Lộ trình du học Đức" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-blue-900/60"></div>
        </div>
        <div class="relative z-10 text-center text-white px-4 pt-16">
            <span class="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur text-sm font-medium mb-4">2 lộ trình chuẩn</span>
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Lộ trình <span class="text-yellow-300">sang Đức</span></h1>
            <p class="text-xl text-white/90 max-w-3xl mx-auto">Chọn lộ trình phù hợp với trình độ học vấn và mục tiêu của bạn</p>
        </div>
    </section>
    
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <!-- Pathway Cards -->
            <div class="grid md:grid-cols-2 gap-8 mb-16">
                <!-- Ausbildung -->
                <div class="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-xl">
                    <div class="h-32 mb-6 rounded-xl overflow-hidden relative">
                        <img src="${images.ausbildung}" alt="Ausbildung" class="w-full h-full object-cover" onerror="this.style.display='none'">
                        <div class="absolute inset-0 bg-gradient-to-br from-blue-500/80 to-cyan-500/80 flex items-center justify-center">
                            <span class="text-6xl">🎓</span>
                        </div>
                    </div>
                    <h2 class="text-2xl font-bold mb-2">Du học nghề (Ausbildung)</h2>
                    <p class="text-white/80 mb-6">Dành cho học sinh tốt nghiệp THPT</p>
                    <div class="space-y-3 mb-6">
                        <div class="flex justify-between border-b border-white/20 pb-2"><span>Thời gian</span><strong>3 năm</strong></div>
                        <div class="flex justify-between border-b border-white/20 pb-2"><span>Chi phí</span><strong>150-200 triệu</strong></div>
                        <div class="flex justify-between"><span>Thu nhập</span><strong class="text-yellow-300">25-45 triệu/tháng</strong></div>
                    </div>
                    <h4 class="font-bold mb-3">Điều kiện:</h4>
                    <ul class="space-y-2 mb-6">
                        <li class="flex items-start gap-2"><span class="text-yellow-300">✓</span> Tốt nghiệp THPT</li>
                        <li class="flex items-start gap-2"><span class="text-yellow-300">✓</span> Độ tuổi 18-27</li>
                        <li class="flex items-start gap-2"><span class="text-yellow-300">✓</span> Sức khỏe tốt</li>
                        <li class="flex items-start gap-2"><span class="text-yellow-300">✓</span> Chứng chỉ tiếng Đức B1</li>
                    </ul>
                    <a href="/dang-ky" class="block w-full text-center py-4 rounded-xl bg-white text-blue-600 font-bold hover:bg-gray-100 transition-colors">Đăng ký tư vấn</a>
                </div>

                <!-- Visa §18/2 -->
                <div class="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-xl">
                    <div class="h-32 mb-6 rounded-xl overflow-hidden relative">
                        <img src="${images.visa18}" alt="Visa 18/2" class="w-full h-full object-cover" onerror="this.style.display='none'">
                        <div class="absolute inset-0 bg-gradient-to-br from-purple-500/80 to-pink-500/80 flex items-center justify-center">
                            <span class="text-6xl">📘</span>
                        </div>
                    </div>
                    <h2 class="text-2xl font-bold mb-2">Visa §18/2 - Lao động có tay nghề</h2>
                    <p class="text-white/80 mb-6">Dành cho người đã tốt nghiệp Đại học</p>
                    <div class="space-y-3 mb-6">
                        <div class="flex justify-between border-b border-white/20 pb-2"><span>Thời gian</span><strong>Trực tiếp làm việc</strong></div>
                        <div class="flex justify-between border-b border-white/20 pb-2"><span>Chi phí</span><strong>100-150 triệu</strong></div>
                        <div class="flex justify-between"><span>Thu nhập</span><strong class="text-yellow-300">40-70 triệu/tháng</strong></div>
                    </div>
                    <h4 class="font-bold mb-3">Điều kiện:</h4>
                    <ul class="space-y-2 mb-6">
                        <li class="flex items-start gap-2"><span class="text-yellow-300">✓</span> Bằng Đại học/Cao đẳng</li>
                        <li class="flex items-start gap-2"><span class="text-yellow-300">✓</span> Kinh nghiệm làm việc</li>
                        <li class="flex items-start gap-2"><span class="text-yellow-300">✓</span> Chứng chỉ B1-B2</li>
                        <li class="flex items-start gap-2"><span class="text-yellow-300">✓</span> Hợp đồng với công ty Đức</li>
                    </ul>
                    <a href="/dang-ky" class="block w-full text-center py-4 rounded-xl bg-white text-purple-600 font-bold hover:bg-gray-100 transition-colors">Đăng ký tư vấn</a>
                </div>
            </div>

            <!-- Timeline Steps -->
            <div class="bg-white rounded-2xl p-8 shadow-xl mb-16">
                <h2 class="text-2xl font-bold text-center mb-8">Các bước thực hiện (Ausbildung)</h2>
                <div class="relative">
                    <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block"></div>
                    <div class="space-y-6">
                        ${journeySteps.map(step => html`
                            <div class="relative flex gap-6 items-start">
                                <div class="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-2xl shadow-lg flex-shrink-0">${step.icon}</div>
                                <div class="flex-1 bg-gray-50 rounded-xl p-6">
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
            </div>

            <!-- Comparison Table -->
            <div class="bg-white rounded-2xl p-8 shadow-xl mb-16 overflow-x-auto">
                <h2 class="text-2xl font-bold text-center mb-8">So sánh 2 lộ trình</h2>
                <table class="w-full min-w-[600px]">
                    <thead>
                        <tr class="border-b-2 border-gray-200">
                            <th class="py-4 px-4 text-left font-semibold text-gray-500">Tiêu chí</th>
                            <th class="py-4 px-4 text-center font-bold text-blue-600">🎓 Ausbildung</th>
                            <th class="py-4 px-4 text-center font-bold text-purple-600">📘 Visa §18/2</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b"><td class="py-4 px-4 font-medium">Đối tượng</td><td class="py-4 px-4 text-center">THPT (18-27 tuổi)</td><td class="py-4 px-4 text-center">Cử nhân ĐH/CĐ</td></tr>
                        <tr class="border-b"><td class="py-4 px-4 font-medium">Thời gian</td><td class="py-4 px-4 text-center">3 năm học + làm</td><td class="py-4 px-4 text-center">Đi làm ngay</td></tr>
                        <tr class="border-b"><td class="py-4 px-4 font-medium">Chi phí</td><td class="py-4 px-4 text-center">150-200 triệu</td><td class="py-4 px-4 text-center">100-150 triệu</td></tr>
                        <tr class="border-b"><td class="py-4 px-4 font-medium">Thu nhập</td><td class="py-4 px-4 text-center text-green-600 font-semibold">25-45 triệu/tháng</td><td class="py-4 px-4 text-center text-green-600 font-semibold">40-70 triệu/tháng</td></tr>
                        <tr class="border-b"><td class="py-4 px-4 font-medium">Tiếng Đức</td><td class="py-4 px-4 text-center">B1</td><td class="py-4 px-4 text-center">B1-B2</td></tr>
                        <tr><td class="py-4 px-4 font-medium">Định cư (PR)</td><td class="py-4 px-4 text-center">Sau 5 năm</td><td class="py-4 px-4 text-center">Sau 4 năm</td></tr>
                    </tbody>
                </table>
            </div>

            <!-- CTA -->
            <div class="text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-12 text-white">
                <h2 class="text-3xl font-bold mb-4">Không chắc nên chọn lộ trình nào?</h2>
                <p class="text-xl text-white/90 mb-8">Đội ngũ tư vấn viên sẽ đánh giá hồ sơ và tư vấn lộ trình phù hợp nhất</p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="/dang-ky" class="px-8 py-4 rounded-xl bg-white text-purple-600 font-bold hover:bg-gray-100 transition-colors">📞 Đăng ký tư vấn miễn phí</a>
                    <a href="/career-quiz" class="px-8 py-4 rounded-xl bg-white/20 text-white font-bold hover:bg-white/30 transition-colors border-2 border-white/30">🎯 Làm test định hướng</a>
                </div>
            </div>
        </div>
    </div>
  `
    return c.html(baseLayout(content, "Lộ trình du học nghề Đức - NgheDuc"))
})

export default app
