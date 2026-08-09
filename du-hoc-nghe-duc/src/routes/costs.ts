import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { baseLayout, images } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

// Chi phí page
app.get('/chi-phi', (c) => {
    const content = html`
    <!-- Hero Cover Section -->
    <section class="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            <img src="${images.chiPhiCover}" alt="Chi phí du học Đức" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-r from-green-900/80 to-emerald-900/60"></div>
        </div>
        <div class="relative z-10 text-center text-white px-4 pt-16">
            <span class="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur text-sm font-medium mb-4">💰 Minh bạch</span>
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Chi phí <span class="text-yellow-300">du học nghề Đức</span></h1>
            <p class="text-xl text-white/90 max-w-3xl mx-auto">Đầu tư thông minh - Hoàn vốn nhanh chóng - Tương lai vững chắc</p>
        </div>
    </section>
    
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <!-- Cost Summary Cards -->
            <div class="grid md:grid-cols-3 gap-8 mb-16">
                <div class="bg-white rounded-2xl p-8 shadow-lg border-t-4 border-blue-500">
                    <div class="text-4xl mb-4">💰</div>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">Chi phí ban đầu</h3>
                    <p class="text-3xl font-bold text-blue-600 mb-4">150-200 triệu</p>
                    <p class="text-gray-600">Bao gồm học phí tiếng, hồ sơ, visa, vé máy bay</p>
                </div>
                <div class="bg-white rounded-2xl p-8 shadow-lg border-t-4 border-green-500">
                    <div class="text-4xl mb-4">🎓</div>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">Học phí tại Đức</h3>
                    <p class="text-3xl font-bold text-green-600 mb-4">0 đồng</p>
                    <p class="text-gray-600">Miễn phí 100% học nghề tại Đức</p>
                </div>
                <div class="bg-white rounded-2xl p-8 shadow-lg border-t-4 border-yellow-500">
                    <div class="text-4xl mb-4">💵</div>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">Lương hàng tháng</h3>
                    <p class="text-3xl font-bold text-yellow-600 mb-4">25-45 triệu</p>
                    <p class="text-gray-600">Được trả lương ngay khi học nghề</p>
                </div>
            </div>

            <!-- Detailed Costs -->
            <div class="grid lg:grid-cols-2 gap-8 mb-16">
                <div class="bg-white rounded-2xl p-8 shadow-lg">
                    <h3 class="text-2xl font-bold mb-6 flex items-center gap-3"><span class="text-3xl">🇻🇳</span> Chi phí tại Việt Nam</h3>
                    <div class="space-y-4">
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Học phí tiếng Đức (A1→B1)</span><span class="font-bold">40-60 triệu</span></div>
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Phí dịch vụ hồ sơ</span><span class="font-bold">30-50 triệu</span></div>
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Vé máy bay 1 chiều</span><span class="font-bold">15-25 triệu</span></div>
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Phí visa & bảo hiểm</span><span class="font-bold">5-10 triệu</span></div>
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Tiền phong tỏa (rút dần)</span><span class="font-bold text-blue-600">~300 triệu</span></div>
                        <div class="flex justify-between items-center py-3 bg-blue-50 rounded-lg px-4"><span class="font-bold">Tổng (không tính phong tỏa)</span><span class="font-bold text-blue-600 text-xl">150-200 triệu</span></div>
                    </div>
                </div>

                <div class="bg-white rounded-2xl p-8 shadow-lg">
                    <h3 class="text-2xl font-bold mb-6 flex items-center gap-3"><span class="text-3xl">🇩🇪</span> Chi phí sinh hoạt tại Đức</h3>
                    <div class="space-y-4">
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Thuê nhà (ký túc xá/phòng)</span><span class="font-bold">250-500 EUR</span></div>
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Ăn uống</span><span class="font-bold">150-250 EUR</span></div>
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Bảo hiểm y tế</span><span class="font-bold">~80 EUR</span></div>
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Đi lại (vé tháng)</span><span class="font-bold">48-85 EUR</span></div>
                        <div class="flex justify-between items-center py-3 border-b"><span class="text-gray-600">Sinh hoạt khác</span><span class="font-bold">50-100 EUR</span></div>
                        <div class="flex justify-between items-center py-3 bg-green-50 rounded-lg px-4"><span class="font-bold">Tổng</span><span class="font-bold text-green-600 text-xl">600-1.000 EUR/tháng</span></div>
                    </div>
                </div>
            </div>

            <!-- ROI Calculator -->
            <div class="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white mb-16">
                <h3 class="text-2xl font-bold mb-6 text-center">📊 Bài toán tài chính</h3>
                <div class="grid md:grid-cols-4 gap-6 text-center">
                    <div class="bg-white/10 rounded-xl p-6">
                        <div class="text-4xl mb-2">💰</div>
                        <div class="text-sm text-white/80 mb-1">Đầu tư ban đầu</div>
                        <div class="text-2xl font-bold">150-200 triệu</div>
                    </div>
                    <div class="bg-white/10 rounded-xl p-6">
                        <div class="text-4xl mb-2">📈</div>
                        <div class="text-sm text-white/80 mb-1">Lương năm 1-3</div>
                        <div class="text-2xl font-bold">25-45 triệu/tháng</div>
                    </div>
                    <div class="bg-white/10 rounded-xl p-6">
                        <div class="text-4xl mb-2">🚀</div>
                        <div class="text-sm text-white/80 mb-1">Lương sau TN</div>
                        <div class="text-2xl font-bold">70-100 triệu/tháng</div>
                    </div>
                    <div class="bg-white/10 rounded-xl p-6">
                        <div class="text-4xl mb-2">⏰</div>
                        <div class="text-sm text-white/80 mb-1">Hoàn vốn</div>
                        <div class="text-2xl font-bold">12-18 tháng</div>
                    </div>
                </div>
                <p class="text-center mt-6 text-white/90">Sau 5 năm, bạn có thể tiết kiệm <strong class="text-yellow-300">500-800 triệu VNĐ</strong> và có cơ hội định cư vĩnh viễn!</p>
            </div>

            <!-- CTA -->
            <div class="text-center">
                <a href="/dang-ky" class="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold text-lg hover:shadow-xl transition-all">
                    <i class="fas fa-calculator"></i> Nhận tư vấn chi tiết về chi phí
                </a>
            </div>
        </div>
    </div>
  `
    return c.html(baseLayout(content, "Chi phí du học nghề Đức - NgheDuc"))
})

export default app
