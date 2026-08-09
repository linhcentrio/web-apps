import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { careerFields } from '../data/careers'
import { baseLayout, images } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

// Ngành nghề page
app.get('/nganh-nghe', (c) => {
    const content = html`
    <!-- Hero Cover Section -->
    <section class="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            <img src="${images.nganhNgheCover}" alt="Ngành nghề du học Đức" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/60"></div>
        </div>
        <div class="relative z-10 text-center text-white px-4 pt-16">
            <span class="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur text-sm font-medium mb-4">6 ngành hot</span>
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Ngành nghề <span class="text-yellow-300">du học nghề Đức</span></h1>
            <p class="text-xl text-white/90 max-w-3xl mx-auto">Các ngành nghề có nhu cầu cao tại Đức với mức lương hấp dẫn</p>
        </div>
    </section>
    
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${careerFields.map(career => html`
                    <div class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all card-hover border border-gray-100">
                        <!-- Career Image - Full realistic display -->
                        <div class="h-52 relative overflow-hidden group">
                            <img src="${career.image}" alt="${career.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                            <!-- Icon badge -->
                            <div class="absolute top-4 left-4 w-14 h-14 rounded-xl bg-white/95 backdrop-blur shadow-lg flex items-center justify-center text-3xl">
                                ${career.icon}
                            </div>
                            <!-- Duration badge -->
                            <span class="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500 text-white text-sm font-bold shadow">${career.duration}</span>
                            <!-- Career name on image -->
                            <h3 class="absolute bottom-4 left-4 right-4 text-2xl font-bold text-white drop-shadow-lg">${career.name}</h3>
                        </div>
                        <div class="p-6">
                            <p class="text-gray-600 mb-4">${career.description}</p>
                            <div class="space-y-3 mb-6">
                                <div class="flex items-center gap-3">
                                    <span class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">💰</span>
                                    <div><span class="text-gray-500 text-sm">Lương</span><div class="font-bold text-green-600">${career.salary}</div></div>
                                </div>
                                <div class="flex items-center gap-3">
                                    <span class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">⏱️</span>
                                    <div><span class="text-gray-500 text-sm">Thời gian</span><div class="font-bold text-blue-600">${career.duration}</div></div>
                                </div>
                                <div class="flex items-center gap-3">
                                    <span class="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">📋</span>
                                    <div><span class="text-gray-500 text-sm">Yêu cầu</span><div class="font-medium text-gray-700">${career.requirement}</div></div>
                                </div>
                            </div>
                            <a href="/dang-ky?career=${career.id}" class="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold hover:shadow-lg transition-all">
                                Đăng ký tư vấn
                            </a>
                        </div>
                    </div>
                `)}
            </div>
        </div>
    </div>
  `
    return c.html(baseLayout(content, "Ngành nghề du học nghề Đức - NgheDuc"))
})

export default app
