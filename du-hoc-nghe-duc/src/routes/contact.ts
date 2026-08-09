import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { siteConfig } from '../data/site'
import { careerFields } from '../data/careers'
import { baseLayout, images } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

// Liên hệ page
app.get('/lien-he', (c) => {
    const content = html`
    <!-- Hero Cover Section -->
    <section class="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            <img src="${images.lienHeCover}" alt="Liên hệ NgheDuc" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-r from-orange-900/80 to-red-900/60"></div>
        </div>
        <div class="relative z-10 text-center text-white px-4 pt-16">
            <span class="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur text-sm font-medium mb-4">📞 Liên hệ</span>
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Kết nối với <span class="text-yellow-300">NgheDuc</span></h1>
            <p class="text-xl text-white/90 max-w-3xl mx-auto">Đội ngũ tư vấn viên sẵn sàng hỗ trợ bạn 24/7</p>
        </div>
    </section>
    
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div class="grid lg:grid-cols-2 gap-12">
                <!-- Contact Info -->
                <div class="space-y-8">
                    <div class="bg-white rounded-2xl p-8 shadow-lg">
                        <h3 class="text-2xl font-bold mb-6">Thông tin liên hệ</h3>
                        <div class="space-y-6">
                            <div class="flex items-start gap-4">
                                <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-phone text-blue-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Hotline</h4>
                                    <p class="text-gray-600">${siteConfig.contact.phone}</p>
                                    <p class="text-sm text-gray-400">${siteConfig.contact.workingHours}</p>
                                </div>
                            </div>
                            <div class="flex items-start gap-4">
                                <div class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-envelope text-green-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Email</h4>
                                    <p class="text-gray-600">${siteConfig.contact.email}</p>
                                </div>
                            </div>
                            <div class="flex items-start gap-4">
                                <div class="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-map-marker-alt text-purple-600"></i>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Địa chỉ</h4>
                                    <p class="text-gray-600">${siteConfig.contact.address}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                        <h3 class="text-2xl font-bold mb-4">Kết nối mạng xã hội</h3>
                        <p class="text-white/80 mb-6">Theo dõi chúng tôi để cập nhật thông tin mới nhất</p>
                        <div class="flex gap-4">
                            <a href="${siteConfig.social.facebook}" class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"><i class="fab fa-facebook-f text-xl"></i></a>
                            <a href="${siteConfig.social.youtube}" class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"><i class="fab fa-youtube text-xl"></i></a>
                            <a href="${siteConfig.social.tiktok}" class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"><i class="fab fa-tiktok text-xl"></i></a>
                            <a href="${siteConfig.social.zalo}" class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"><span class="font-bold">Z</span></a>
                        </div>
                    </div>
                </div>

                <!-- Contact Form -->
                <div class="bg-white rounded-2xl p-8 shadow-lg">
                    <h3 class="text-2xl font-bold mb-6">Gửi tin nhắn</h3>
                    <form id="contact-form" class="space-y-4">
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Họ và tên *</label>
                            <input type="text" name="name" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" placeholder="Nhập họ và tên" title="Họ và tên của bạn">
                        </div>
                        <div class="grid md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Số điện thoại *</label>
                                <input type="tel" name="phone" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" placeholder="Nhập số điện thoại" title="Số điện thoại liên hệ">
                            </div>
                            <div>
                                <label class="block text-gray-700 font-medium mb-2">Email</label>
                                <input type="email" name="email" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" placeholder="Nhập email" title="Địa chỉ email">
                            </div>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Ngành quan tâm</label>
                            <select name="career" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" title="Chọn ngành nghề quan tâm">
                                <option value="">Chọn ngành</option>
                                ${careerFields.map(career => html`<option value="${career.id}">${career.icon} ${career.name}</option>`)}
                            </select>
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">Nội dung tin nhắn</label>
                            <textarea name="message" rows="4" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" placeholder="Nhập nội dung tin nhắn..." title="Nội dung tin nhắn"></textarea>
                        </div>
                    <label class="flex items-start gap-3 rounded-2xl bg-blue-50 p-4 text-sm text-slate-600">
                            <input type="checkbox" required class="mt-1" />
                            <span>Tôi đồng ý để NgheDuc lưu thông tin liên hệ, gọi tư vấn lộ trình và xử lý dữ liệu theo mục đích tuyển sinh. Không chia sẻ cho bên thứ ba ngoài đối tác xử lý hồ sơ khi có xác nhận.</span>
                        </label>
                        <button type="submit" class="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold hover:shadow-lg transition-all">
                            <i class="fas fa-paper-plane mr-2"></i> Gửi tin nhắn
                        </button>
                        <p id="form-message" class="text-center text-sm hidden"></p>
                    </form>
                </div>
            </div>
        </div>
    </div>
  `
    return c.html(baseLayout(content, "Liên hệ - NgheDuc"))
})

// Đăng ký page
app.get('/dang-ky', (c) => {
    const career = c.req.query('career') || ''
    const content = html`
    <div class="min-h-screen relative">
        <!-- Background Cover -->
        <div class="absolute inset-0">
            <img src="${images.dangKyCover}" alt="Đăng ký tư vấn" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/90 to-pink-900/90"></div>
        </div>
        
        <div class="relative z-10 pt-24 pb-16 flex items-center justify-center min-h-screen">
            <div class="max-w-lg mx-auto px-4 w-full">
                <div class="bg-white rounded-2xl p-8 shadow-2xl">
                    <div class="text-center mb-8">
                        <img src="${images.logo}" alt="NgheDuc Logo" class="w-20 h-20 rounded-2xl object-cover mx-auto mb-4 shadow-lg">
                        <h1 class="text-3xl font-bold text-gray-900 mb-2">Đăng ký tư vấn miễn phí</h1>
                        <p class="text-gray-600">Nhận lộ trình cá nhân hóa trong 24 giờ</p>
                    </div>

                <form id="register-form" class="space-y-4">
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Họ và tên *</label>
                        <input type="text" name="name" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" placeholder="Nhập họ và tên" title="Họ và tên của bạn">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Số điện thoại *</label>
                        <input type="tel" name="phone" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" placeholder="Nhập số điện thoại" title="Số điện thoại liên hệ">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Email</label>
                        <input type="email" name="email" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" placeholder="Nhập email" title="Địa chỉ email">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Ngành quan tâm</label>
                        <select name="career" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" title="Chọn ngành nghề quan tâm">
                            <option value="">Chọn ngành</option>
                            ${careerFields.map(c => html`<option value="${c.id}" ${c.id === career ? 'selected' : ''}>${c.icon} ${c.name}</option>`)}
                        </select>
                    </div>
                    <div>
                        <label class="block text-gray-700 font-medium mb-2">Ghi chú</label>
                        <textarea name="message" rows="3" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-500" placeholder="Câu hỏi hoặc yêu cầu đặc biệt..." title="Ghi chú hoặc yêu cầu"></textarea>
                    </div>
                    <label class="flex items-start gap-3 rounded-2xl bg-blue-50 p-4 text-sm text-slate-600">
                        <input type="checkbox" required class="mt-1" />
                        <span>Tôi đồng ý nhận tư vấn và cho phép NgheDuc xử lý thông tin liên hệ/hồ sơ để đánh giá lộ trình du học nghề Đức.</span>
                    </label>
                    <button type="submit" class="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold text-lg hover:shadow-lg transition-all">
                        Đăng ký ngay
                    </button>
                    <p id="form-message" class="text-center text-sm hidden"></p>
                </form>

                <div class="mt-8 pt-8 border-t text-center">
                    <p class="text-gray-500 mb-4">Hoặc liên hệ trực tiếp</p>
                    <div class="flex justify-center gap-4">
                        <a href="tel:${siteConfig.contact.phone}" class="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-100 text-green-700 font-medium hover:bg-green-200 transition-colors">
                            <i class="fas fa-phone"></i> ${siteConfig.contact.phone}
                        </a>
                        <a href="${siteConfig.social.zalo}" class="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-100 text-blue-700 font-medium hover:bg-blue-200 transition-colors">
                            <span class="font-bold">Zalo</span>
                        </a>
                    </div>
                </div>
                            </div>
            </div>
        </div>
    </div>
  `
    return c.html(baseLayout(content, "Đăng ký tư vấn - NgheDuc"))
})

export default app
