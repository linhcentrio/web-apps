import { html, raw } from 'hono/html'
import type { HtmlEscapedString } from 'hono/utils/html'
import { navItems, siteConfig } from '../data/site'

// Image paths configuration
export const images = {
    // Hero & backgrounds
    hero: "/static/images/hero.jpg",

    // Career images - realistic professional photos
    nursing: "/static/images/nursing.jpg",
    hotel: "/static/images/hotel.jpg",
    mechanic: "/static/images/mechanic.jpg",
    electronic: "/static/images/electronic.jpg",
    food: "/static/images/food.jpg",
    construction: "/static/images/construction.jpg",

    // Pathway images
    ausbildung: "/static/images/ausbildung.jpg",
    visa18: "/static/images/visa18.jpg",

    // Logo
    logo: "/static/images/logo.png",

    // Page cover images
    nganhNgheCover: "/static/images/cover_nganhnghe.jpg",
    lotrinhCover: "/static/images/cover_lotrinh.jpg",
    chiPhiCover: "/static/images/cover_chiphi.jpg",
    blogCover: "/static/images/cover_blog.jpg",
    lienHeCover: "/static/images/cover_lienhe.jpg",
    dangKyCover: "/static/images/cover_dangky.jpg",
    careerQuizCover: "/static/images/cover_careerquiz.jpg"
}

export const headerComponent = () => html`
<header class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
            <a href="/" class="flex items-center gap-2">
                <img src="${images.logo}" alt="NgheDuc Logo" class="w-10 h-10 rounded-lg object-cover">
                <span class="text-2xl font-bold text-blue-600">NgheDuc Global</span>
            </a>
            <nav class="hidden md:flex items-center gap-6">
                ${navItems.map((item) => html`<a href="${item.href}" class="text-gray-700 hover:text-blue-600 transition-colors font-medium">${item.label}</a>`)}
            </nav>
            <div class="flex items-center gap-3">
                <a href="/auth" class="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 text-blue-700 font-bold hover:bg-blue-50 transition-all">
                    <i class="fas fa-right-to-bracket"></i> Đăng nhập
                </a>
                <a href="/dang-ky" class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold hover:shadow-lg transition-all">
                    <i class="fas fa-phone"></i> Kiểm tra hồ sơ
                </a>
                <button id="mobile-menu-btn" class="md:hidden p-2 rounded-lg hover:bg-gray-100">
                    <i class="fas fa-bars text-xl"></i>
                </button>
            </div>
        </div>
    </div>
    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t">
        <div class="px-4 py-3 space-y-2">
            ${navItems.map((item) => html`<a href="${item.href}" class="block py-2 text-gray-700 hover:text-blue-600">${item.label}</a>`)}
            <a href="/auth" class="block py-2 text-blue-700 font-bold">Đăng nhập theo role</a>
            <a href="/dang-ky" class="block py-2 text-orange-600 font-bold">Kiểm tra hồ sơ</a>
        </div>
    </div>
</header>
`

export const footerComponent = () => html`
<footer class="bg-gray-900 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-8 mb-12">
            <div>
                <div class="flex items-center gap-3 mb-4">
                    <img src="${images.logo}" alt="NgheDuc Logo" class="w-12 h-12 rounded-lg object-cover">
                    <span class="text-2xl font-bold">NgheDuc Global</span>
                </div>
                <p class="text-gray-400 mb-4">${siteConfig.description}</p>
                <div class="flex gap-3">
                    <a href="${siteConfig.social.facebook}" class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition-colors"><i class="fab fa-facebook-f"></i></a>
                    <a href="${siteConfig.social.youtube}" class="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 transition-colors"><i class="fab fa-youtube"></i></a>
                    <a href="${siteConfig.social.tiktok}" class="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600 transition-colors"><i class="fab fa-tiktok"></i></a>
                </div>
            </div>
            <div>
                <h4 class="font-bold text-lg mb-4">Nền tảng</h4>
                <ul class="space-y-2 text-gray-400">
                    <li><a href="/thi-truong" class="hover:text-white transition-colors">Thị trường</a></li>
                    <li><a href="/chuong-trinh" class="hover:text-white transition-colors">Chương trình</a></li>
                    <li><a href="/nganh-nghe" class="hover:text-white transition-colors">Ngành nghề</a></li>
                    <li><a href="/lo-trinh" class="hover:text-white transition-colors">Lộ trình</a></li>
                </ul>
            </div>
            <div>
                <h4 class="font-bold text-lg mb-4">Thị trường hot</h4>
                <ul class="space-y-2 text-gray-400">
                    <li><a href="/thi-truong/duc" class="hover:text-white transition-colors">Đức</a></li>
                    <li><a href="/thi-truong/nhat-ban" class="hover:text-white transition-colors">Nhật Bản</a></li>
                    <li><a href="/thi-truong/han-quoc" class="hover:text-white transition-colors">Hàn Quốc</a></li>
                    <li><a href="/thi-truong/canada" class="hover:text-white transition-colors">Canada</a></li>
                </ul>
            </div>
            <div>
                <h4 class="font-bold text-lg mb-4">Liên hệ</h4>
                <ul class="space-y-3 text-gray-400">
                    <li class="flex items-center gap-2"><i class="fas fa-phone text-yellow-500"></i> ${siteConfig.contact.phone}</li>
                    <li class="flex items-center gap-2"><i class="fas fa-envelope text-yellow-500"></i> ${siteConfig.contact.email}</li>
                    <li class="flex items-center gap-2"><i class="fas fa-map-marker-alt text-yellow-500"></i> ${siteConfig.contact.address}</li>
                    <li class="flex items-center gap-2"><i class="fas fa-clock text-yellow-500"></i> ${siteConfig.contact.workingHours}</li>
                </ul>
            </div>
        </div>
        <div class="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>&copy; 2024 NgheDuc Platform. All rights reserved.</p>
        </div>
    </div>
</footer>
`

export const chatWidgetComponent = () => html`
<!-- Chat Widget -->
<div id="chat-widget" class="fixed bottom-6 right-6 z-50">
    <!-- Chat Button -->
    <button id="chat-toggle" class="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
        <i class="fas fa-comments text-2xl"></i>
    </button>
    
    <!-- Chat Window -->
    <div id="chat-window" class="hidden absolute bottom-20 right-0 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">🤖</div>
                    <div>
                        <h3 class="font-bold">AI tư vấn lộ trình quốc tế</h3>
                        <p class="text-xs text-white/80">Du học · XKLĐ · định cư</p>
                    </div>
                </div>
                <button id="chat-close" class="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
        
        <div id="chat-messages" class="h-80 overflow-y-auto p-4 space-y-4">
            <div class="chat-message flex gap-3">
                <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">🤖</div>
                <div class="bg-gray-100 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                    <p class="text-sm">Xin chào! Tôi có thể giúp bạn so sánh thị trường và lộ trình phù hợp:</p>
                    <ul class="text-sm mt-2 space-y-1 text-gray-600">
                        <li>• Đức, Nhật, Hàn, Đài Loan</li>
                        <li>• Canada, Mỹ, Úc</li>
                        <li>• Du học, XKLĐ, tay nghề</li>
                        <li>• Chi phí, visa, định cư</li>
                    </ul>
                </div>
            </div>
        </div>
        
        <div class="p-4 border-t bg-gray-50">
            <div id="quick-replies" class="flex flex-wrap gap-2 mb-3">
                <button class="quick-reply px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm hover:bg-blue-200 transition-colors">Nên chọn nước nào?</button>
                <button class="quick-reply px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm hover:bg-blue-200 transition-colors">Chi phí Canada?</button>
                <button class="quick-reply px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm hover:bg-blue-200 transition-colors">XKLĐ Nhật/Hàn</button>
                <button class="quick-reply px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm hover:bg-blue-200 transition-colors">Định cư Đức</button>
            </div>
            <form id="chat-lead-form" class="mb-3 grid gap-2 rounded-2xl border border-blue-100 bg-white p-3">
                <p class="text-xs font-bold text-slate-700">Để counselor gọi lại, để lại SĐT/Zalo:</p>
                <div class="grid grid-cols-[1fr_auto] gap-2">
                    <input type="tel" id="chat-lead-phone" placeholder="SĐT/Zalo" class="px-3 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-blue-500">
                    <button type="submit" class="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-bold text-white">Gửi</button>
                </div>
                <input type="text" id="chat-lead-name" placeholder="Tên của bạn (tuỳ chọn)" class="px-3 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-blue-500">
            </form>
            <form id="chat-form" class="flex gap-2">
                <input type="text" id="chat-input" placeholder="Nhập câu hỏi..." class="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-blue-500">
                <button type="submit" class="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </form>
        </div>
    </div>
</div>
`

export const baseLayout = (content: string | HtmlEscapedString | Promise<HtmlEscapedString>, title: string = "NgheDuc Global - Du học, việc làm và định cư quốc tế") => html`
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <meta name="description" content="${siteConfig.description}">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <style>
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.6s ease-out forwards; }
        .gradient-text { background: linear-gradient(135deg, #f59e0b, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.12); }
        .btn-primary { @apply px-8 py-4 rounded-2xl font-bold transition-all duration-300; background: linear-gradient(135deg, #f59e0b, #ea580c); color: #111; }
        .btn-primary:hover { transform: scale(1.02); box-shadow: 0 8px 20px rgba(234,88,12,0.4); }
        .chat-message { animation: fadeInUp 0.3s ease-out; }
        .typing-indicator span { animation: bounce 1.4s infinite ease-in-out both; }
        .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
        .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
        @keyframes bounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } }
    </style>
</head>
<body class="bg-gray-50 text-gray-900">
    ${headerComponent()}
    <main>${raw(content)}</main>
    ${footerComponent()}
    ${chatWidgetComponent()}
    <script src="/static/app.js"></script>
</body>
</html>
`
