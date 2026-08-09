import { Hono } from 'hono'
import { html } from 'hono/html'
import type { Bindings } from '../types'
import { baseLayout, images } from '../layouts/BaseLayout'

const app = new Hono<{ Bindings: Bindings }>()

// Blog page
app.get('/blog', (c) => {
    const blogPosts = [
        { id: 1, title: "10 điều cần biết trước khi du học nghề Đức", excerpt: "Những kinh nghiệm quý báu từ các du học sinh thành công...", date: "15/01/2024", category: "Kinh nghiệm", image: "🎓" },
        { id: 2, title: "So sánh Ausbildung và Du học Đại học tại Đức", excerpt: "Phân tích ưu nhược điểm của từng con đường...", date: "12/01/2024", category: "Hướng dẫn", image: "📊" },
        { id: 3, title: "Ngành Điều dưỡng - Cơ hội vàng tại Đức", excerpt: "Tìm hiểu về nhu cầu và cơ hội nghề điều dưỡng...", date: "10/01/2024", category: "Ngành nghề", image: "🏥" },
        { id: 4, title: "Học tiếng Đức từ A0 đến B1 trong 10 tháng", excerpt: "Phương pháp học tiếng Đức hiệu quả cho người mới bắt đầu...", date: "08/01/2024", category: "Tiếng Đức", image: "📚" },
        { id: 5, title: "Cuộc sống của du học sinh nghề tại Berlin", excerpt: "Chia sẻ từ bạn Minh về cuộc sống hàng ngày tại Đức...", date: "05/01/2024", category: "Chia sẻ", image: "🏙️" },
        { id: 6, title: "Hồ sơ visa du học nghề - Checklist đầy đủ", excerpt: "Danh sách giấy tờ và quy trình xin visa chi tiết...", date: "03/01/2024", category: "Visa", image: "📋" }
    ]

    const content = html`
    <!-- Hero Cover Section -->
    <section class="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <div class="absolute inset-0">
            <img src="${images.blogCover}" alt="Blog NgheDuc" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-purple-900/60"></div>
        </div>
        <div class="relative z-10 text-center text-white px-4 pt-16">
            <span class="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur text-sm font-medium mb-4">📚 Kiến thức</span>
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Blog <span class="text-yellow-300">NgheDuc</span></h1>
            <p class="text-xl text-white/90 max-w-3xl mx-auto">Chia sẻ kinh nghiệm, hướng dẫn và kiến thức về du học nghề Đức</p>
        </div>
    </section>
    
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${blogPosts.map(post => html`
                    <article class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all card-hover">
                        <div class="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                            <span class="text-7xl">${post.image}</span>
                        </div>
                        <div class="p-6">
                            <div class="flex items-center gap-3 mb-3">
                                <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 text-xs font-medium">${post.category}</span>
                                <span class="text-gray-400 text-sm">${post.date}</span>
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 mb-2 hover:text-indigo-600 transition-colors">${post.title}</h3>
                            <p class="text-gray-600 mb-4">${post.excerpt}</p>
                            <a href="/blog/${post.id}" class="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all">
                                Đọc tiếp <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </article>
                `)}
            </div>

            <div class="text-center mt-12">
                <button class="px-8 py-4 rounded-xl border-2 border-indigo-600 text-indigo-600 font-bold hover:bg-indigo-600 hover:text-white transition-all">
                    Xem thêm bài viết
                </button>
            </div>
        </div>
    </div>
  `
    return c.html(baseLayout(content, "Blog - Kiến thức du học nghề Đức - NgheDuc"))
})

export default app
