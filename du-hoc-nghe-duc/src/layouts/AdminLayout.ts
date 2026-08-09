import { html, raw } from 'hono/html'

// Admin layout wrapper with sidebar
export const adminLayout = (content: string, title: string, activeMenu: string) => {
    const navItems = [
        { href: "/admin", label: "Dashboard", icon: "fa-home" },
        { href: "/admin/leads", label: "Leads", icon: "fa-users" },
        { href: "/admin/analytics", label: "Thống kê", icon: "fa-chart-bar" },
        { href: "/admin/email", label: "Email", icon: "fa-envelope" },
        { href: "/admin/documents", label: "Tài liệu", icon: "fa-file-alt" },
        { href: "/admin/templates", label: "Mẫu văn bản", icon: "fa-clipboard" },
        { href: "/admin/payments", label: "Thanh toán", icon: "fa-credit-card" },
    ]

    const sidebar = navItems.map(item => `
        <a href="${item.href}" class="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeMenu === item.href ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-100'}">
            <i class="fas ${item.icon} w-5"></i>
            <span>${item.label}</span>
        </a>
    `).join('')

    return html`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} - Admin CRM</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <style>
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        </style>
    </head>
    <body class="bg-gray-100">
        <div class="min-h-screen flex">
            <!-- Sidebar -->
            <aside class="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 hidden lg:block overflow-y-auto">
                <div class="p-6">
                    <a href="/" class="flex items-center gap-3 mb-8">
                        <div class="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">N</div>
                        <span class="text-xl font-bold">NgheDuc</span>
                    </a>
                    <nav class="space-y-1">
                        ${raw(sidebar)}
                    </nav>
                </div>
                <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                    <a href="/" class="flex items-center gap-3 text-gray-600 hover:text-gray-900">
                        <i class="fas fa-arrow-left"></i>
                        <span>Về trang chủ</span>
                    </a>
                </div>
            </aside>
            
            <!-- Main Content -->
            <main class="flex-1 lg:ml-64 p-6">
                <!-- Mobile Header -->
                <div class="lg:hidden mb-6 flex items-center justify-between">
                    <a href="/" class="text-xl font-bold">NgheDuc Admin</a>
                    <button onclick="document.getElementById('mobile-menu').classList.toggle('hidden')" class="p-2 rounded-lg bg-white shadow">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
                <div id="mobile-menu" class="hidden lg:hidden mb-6 bg-white rounded-xl p-4 shadow">
                    <nav class="space-y-2">
                        ${raw(sidebar)}
                    </nav>
                </div>
                
                <div class="animate-fade-in">
                    ${raw(content)}
                </div>
            </main>
        </div>
        <script src="/static/app.js"></script>
    </body>
    </html>
    `
}
