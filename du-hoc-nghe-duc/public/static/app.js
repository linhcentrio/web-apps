// NgheDuc Frontend JavaScript

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function () {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // FAQ Toggle
    document.querySelectorAll('.faq-toggle').forEach(button => {
        button.addEventListener('click', function () {
            const content = this.nextElementSibling;
            const icon = this.querySelector('.faq-icon');

            content.classList.toggle('hidden');
            if (icon) {
                icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        });
    });

    // Contact Form Submission
    const forms = document.querySelectorAll('#contact-form, #register-form');
    forms.forEach(form => {
        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            data.referrer = document.referrer || '';
            data.landingPage = window.location.pathname;
            data.campaign = new URLSearchParams(window.location.search).get('utm_campaign') || new URLSearchParams(window.location.search).get('campaign') || '';
            data.source = data.source || new URLSearchParams(window.location.search).get('utm_source') || 'website_form';
            const messageEl = this.querySelector('#form-message');
            const submitBtn = this.querySelector('button[type="submit"]');

            // Disable button during submission
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Đang gửi...';

            try {
                const response = await fetch('/api/leads', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (result.success) {
                    messageEl.textContent = result.message;
                    messageEl.className = 'mt-4 text-center text-sm text-green-600';
                    messageEl.classList.remove('hidden');
                    this.reset();
                } else {
                    throw new Error(result.error);
                }
            } catch (error) {
                messageEl.textContent = 'Có lỗi xảy ra. Vui lòng thử lại!';
                messageEl.className = 'mt-4 text-center text-sm text-red-600';
                messageEl.classList.remove('hidden');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i> Đăng ký tư vấn miễn phí';
            }
        });
    });

    // Chat Widget
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const chatLeadForm = document.getElementById('chat-lead-form');
    const chatLeadPhone = document.getElementById('chat-lead-phone');
    const chatLeadName = document.getElementById('chat-lead-name');
    const chatHistory = [];

    if (chatToggle && chatWindow) {
        chatToggle.addEventListener('click', function () {
            chatWindow.classList.toggle('hidden');
            if (!chatWindow.classList.contains('hidden')) {
                chatInput.focus();
            }
        });

        chatClose.addEventListener('click', function () {
            chatWindow.classList.add('hidden');
        });

        // Quick replies
        document.querySelectorAll('.quick-reply').forEach(btn => {
            btn.addEventListener('click', function () {
                sendChatMessage(this.textContent);
            });
        });

        if (chatLeadForm) {
            chatLeadForm.addEventListener('submit', submitChatLead);
        }

        // Chat form submit
        chatForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const message = chatInput.value.trim();
            if (message) {
                sendChatMessage(message);
                chatInput.value = '';
            }
        });
    }

    async function sendChatMessage(message) {
        // Add user message
        addChatMessage(message, 'user');
        chatHistory.push({ role: 'user', content: message });

        // Show typing indicator
        const typingEl = document.createElement('div');
        typingEl.className = 'chat-message flex gap-3 typing-msg';
        typingEl.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">🤖</div>
            <div class="bg-gray-100 rounded-2xl rounded-tl-none p-3">
                <div class="typing-indicator flex gap-1">
                    <span class="w-2 h-2 rounded-full bg-gray-400"></span>
                    <span class="w-2 h-2 rounded-full bg-gray-400"></span>
                    <span class="w-2 h-2 rounded-full bg-gray-400"></span>
                </div>
            </div>
        `;
        chatMessages.appendChild(typingEl);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message, history: chatHistory.slice(-8) })
            });

            const result = await response.json();

            // Remove typing indicator
            typingEl.remove();

            if (result.success) {
                addChatMessage(result.response, 'bot');
                chatHistory.push({ role: 'assistant', content: result.response });
            } else {
                addChatMessage('Xin lỗi, có lỗi xảy ra. Vui lòng thử lại!', 'bot');
            }
        } catch (error) {
            typingEl.remove();
            addChatMessage('Xin lỗi, có lỗi xảy ra. Vui lòng thử lại!', 'bot');
        }
    }

    async function submitChatLead(e) {
        e.preventDefault();
        const phone = chatLeadPhone?.value.trim();
        if (!phone) {
            addChatMessage('Bạn để lại số điện thoại/Zalo để counselor gọi lại nhé.', 'bot');
            return;
        }
        try {
            const response = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: chatLeadName?.value.trim() || 'Lead từ chatbot',
                    phone,
                    message: chatHistory.map(item => `${item.role}: ${item.content}`).join('\n').slice(-1200),
                    source: 'chatbot',
                    socialChannel: 'chatbot',
                    referrer: document.referrer || '',
                    landingPage: window.location.pathname
                })
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.error || 'lead failed');
            addChatMessage('Đã nhận thông tin. Counselor sẽ liên hệ lại qua SĐT/Zalo này trong thời gian sớm nhất.', 'bot');
            chatLeadForm?.classList.add('hidden');
        } catch (error) {
            addChatMessage('Chưa gửi được thông tin. Bạn thử lại hoặc vào trang Đăng ký tư vấn nhé.', 'bot');
        }
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    }

    function addChatMessage(text, sender) {
        const msgEl = document.createElement('div');
        msgEl.className = `chat-message flex gap-3 ${sender === 'user' ? 'flex-row-reverse' : ''}`;

        // Convert markdown-like formatting
        const formattedText = escapeHTML(text)
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
        if (sender === 'user') {
            msgEl.innerHTML = `
                <div class="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">👤</div>
                <div class="bg-blue-600 text-white rounded-2xl rounded-tr-none p-3 max-w-[80%]">
                    <p class="text-sm">${formattedText}</p>
                </div>
            `;
        } else {
            msgEl.innerHTML = `
                <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">🤖</div>
                <div class="bg-gray-100 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                    <p class="text-sm">${formattedText}</p>
                </div>
            `;
        }

        chatMessages.appendChild(msgEl);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Global mobility quiz logic
    const quizContainer = document.getElementById('quiz-container');
    const quizResult = document.getElementById('quiz-result');

    if (quizContainer) {
        const questions = [
            { question: "Mục tiêu chính của bạn là gì?", options: [
                { text: "Du học lấy bằng và cơ hội sau tốt nghiệp", value: "study" },
                { text: "Đi làm nhanh, tích lũy tài chính", value: "labor" },
                { text: "Học nghề/tay nghề có lộ trình làm việc", value: "vocational" },
                { text: "Định cư dài hạn cho bản thân/gia đình", value: "settlement" }
            ]},
            { question: "Ngân sách dự kiến của bạn?", options: [
                { text: "Dưới 120 triệu VNĐ", value: "budget_low" },
                { text: "120-300 triệu VNĐ", value: "budget_mid" },
                { text: "300-700 triệu VNĐ", value: "budget_high" },
                { text: "Trên 700 triệu VNĐ", value: "budget_premium" }
            ]},
            { question: "Nền tảng hiện tại?", options: [
                { text: "Tốt nghiệp THPT", value: "thpt" },
                { text: "Trung cấp/Cao đẳng/Đại học", value: "degree" },
                { text: "Có tay nghề/kinh nghiệm làm việc", value: "experienced" },
                { text: "Muốn đổi ngành từ đầu", value: "restart" }
            ]},
            { question: "Ngoại ngữ mạnh nhất của bạn?", options: [
                { text: "Tiếng Anh", value: "english" },
                { text: "Tiếng Đức", value: "german" },
                { text: "Tiếng Nhật/Hàn/Trung", value: "east_asia_language" },
                { text: "Chưa có ngoại ngữ rõ", value: "no_language" }
            ]},
            { question: "Bạn muốn xuất cảnh trong khoảng thời gian nào?", options: [
                { text: "3-6 tháng", value: "fast" },
                { text: "6-12 tháng", value: "medium" },
                { text: "12-18 tháng", value: "planned" },
                { text: "Có thể chuẩn bị trên 18 tháng", value: "long_term" }
            ]},
            { question: "Nhóm ngành bạn quan tâm nhất?", options: [
                { text: "Điều dưỡng/chăm sóc/y tế", value: "healthcare" },
                { text: "Cơ khí/điện/hàn/kỹ thuật", value: "technical" },
                { text: "Nhà hàng/khách sạn/dịch vụ", value: "hospitality" },
                { text: "Học thuật/STEM/kinh doanh", value: "academic" }
            ]}
        ];

        let currentQuestion = 0;
        let answers = [];

        const currentQEl = document.getElementById('current-q');
        const progressBar = document.getElementById('progress-bar');
        const progressPercent = document.getElementById('progress-percent');
        const quizQuestion = document.getElementById('quiz-question');
        const prevBtn = document.getElementById('quiz-prev');
        const nextBtn = document.getElementById('quiz-next');

        function renderQuestion() {
            const q = questions[currentQuestion];
            quizQuestion.innerHTML = `
                <h2 class="text-2xl font-bold text-gray-900 mb-6">${q.question}</h2>
                <div id="quiz-options" class="space-y-3">
                    ${q.options.map(opt => `
                        <button class="quiz-option w-full text-left p-4 rounded-xl border-2 border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all ${answers[currentQuestion] === opt.value ? 'border-indigo-500 bg-indigo-50' : ''}" data-value="${opt.value}">
                            ${opt.text}
                        </button>
                    `).join('')}
                </div>
            `;

            // Add click handlers
            document.querySelectorAll('.quiz-option').forEach(btn => {
                btn.addEventListener('click', function () {
                    answers[currentQuestion] = this.dataset.value;
                    document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('border-indigo-500', 'bg-indigo-50'));
                    this.classList.add('border-indigo-500', 'bg-indigo-50');
                    nextBtn.disabled = false;
                });
            });

            // Update progress
            currentQEl.textContent = currentQuestion + 1;
            const progress = ((currentQuestion) / questions.length) * 100;
            progressBar.style.width = progress + '%';
            progressPercent.textContent = Math.round(progress) + '%';

            // Update buttons
            prevBtn.disabled = currentQuestion === 0;
            nextBtn.disabled = !answers[currentQuestion];
            nextBtn.textContent = currentQuestion === questions.length - 1 ? 'Xem kết quả' : 'Tiếp theo →';
        }

        prevBtn.addEventListener('click', function () {
            if (currentQuestion > 0) {
                currentQuestion--;
                renderQuestion();
            }
        });

        nextBtn.addEventListener('click', async function () {
            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                renderQuestion();
            } else {
                // Submit quiz
                try {
                    const response = await fetch('/api/career-quiz', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ answers, questions: questions.map(q => q.question) })
                    });

                    const result = await response.json();

                    if (result.success) {
                        quizContainer.classList.add('hidden');
                        quizResult.classList.remove('hidden');
                        const recommendation = result.result;
                        document.getElementById('result-career').textContent = `${recommendation.market || recommendation.career} · ${recommendation.pathway || 'Lộ trình đề xuất'}`;
                        document.getElementById('result-description').innerHTML = `
                            <p class="mb-4">${recommendation.reason || recommendation.description}</p>
                            <p class="font-bold">Ngành nên ưu tiên: ${recommendation.career || 'cần counselor kiểm tra thêm'}</p>
                            <p class="mt-2 text-blue-50">Mức phù hợp: ${Math.round((recommendation.confidence || 0.7) * 100)}%</p>
                        `;
                        const marketLink = document.getElementById('result-market-link');
                        const programLink = document.getElementById('result-program-link');
                        if (marketLink && recommendation.market_slug) marketLink.href = `/thi-truong/${recommendation.market_slug}`;
                        if (programLink && recommendation.market_id) programLink.href = `/chuong-trinh?country=${recommendation.market_id}`;
                    }
                } catch (error) {
                    alert('Có lỗi xảy ra. Vui lòng thử lại!');
                }
            }
        });

        renderQuestion();
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

console.log('NgheDuc App Loaded');

// ============================================================
// PWA SUPPORT
// ============================================================

// Register Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            const registration = await navigator.serviceWorker.register('/sw.js');
            console.log('[PWA] Service Worker registered:', registration.scope);

            // Check for updates
            registration.addEventListener('updatefound', () => {
                const newWorker = registration.installing;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        // New version available
                        showUpdateNotification();
                    }
                });
            });
        } catch (error) {
            console.error('[PWA] Service Worker registration failed:', error);
        }
    });
}

// PWA Install Prompt
let deferredPrompt;
const installBanner = document.getElementById('pwa-install-banner');
const installBtn = document.getElementById('pwa-install-btn');
const installDismiss = document.getElementById('pwa-install-dismiss');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;

    // Show install banner if not dismissed before
    if (!localStorage.getItem('pwa-install-dismissed') && installBanner) {
        setTimeout(() => {
            installBanner.classList.remove('hidden');
            installBanner.classList.add('animate-slide-up');
        }, 3000);
    }
});

if (installBtn) {
    installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === 'accepted') {
            console.log('[PWA] User accepted install');
        }

        deferredPrompt = null;
        installBanner?.classList.add('hidden');
    });
}

if (installDismiss) {
    installDismiss.addEventListener('click', () => {
        installBanner?.classList.add('hidden');
        localStorage.setItem('pwa-install-dismissed', 'true');
    });
}

// Show update notification
function showUpdateNotification() {
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-indigo-600 text-white p-4 rounded-xl shadow-lg z-50 animate-slide-up';
    notification.innerHTML = `
        <div class="flex items-center gap-3">
            <i class="fas fa-sync-alt"></i>
            <div class="flex-1">
                <p class="font-medium">Có bản cập nhật mới!</p>
                <p class="text-sm opacity-90">Tải lại để sử dụng phiên bản mới nhất.</p>
            </div>
            <button onclick="location.reload()" class="px-3 py-1 bg-white text-indigo-600 rounded-lg text-sm font-medium">
                Tải lại
            </button>
        </div>
    `;
    document.body.appendChild(notification);
}

// ============================================================
// VOICE ASSISTANT (Web Speech API)
// ============================================================

class VoiceAssistant {
    constructor() {
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.voiceBtn = document.getElementById('voice-assistant-btn');
        this.voiceIndicator = document.getElementById('voice-indicator');

        this.init();
    }

    init() {
        // Check browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            console.log('[Voice] Speech recognition not supported');
            if (this.voiceBtn) this.voiceBtn.style.display = 'none';
            return;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = 'vi-VN'; // Vietnamese

        this.recognition.onstart = () => {
            this.isListening = true;
            if (this.voiceBtn) {
                this.voiceBtn.classList.add('voice-active');
                this.voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
            }
            if (this.voiceIndicator) {
                this.voiceIndicator.classList.remove('hidden');
            }
        };

        this.recognition.onend = () => {
            this.isListening = false;
            if (this.voiceBtn) {
                this.voiceBtn.classList.remove('voice-active');
                this.voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            }
            if (this.voiceIndicator) {
                this.voiceIndicator.classList.add('hidden');
            }
        };

        this.recognition.onresult = (event) => {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }

            if (event.results[event.resultIndex].isFinal) {
                this.handleCommand(transcript.toLowerCase().trim());
            }
        };

        this.recognition.onerror = (event) => {
            console.error('[Voice] Error:', event.error);
            this.stop();
        };

        // Attach click handler
        if (this.voiceBtn) {
            this.voiceBtn.addEventListener('click', () => this.toggle());
        }
    }

    toggle() {
        if (this.isListening) {
            this.stop();
        } else {
            this.start();
        }
    }

    start() {
        if (this.recognition && !this.isListening) {
            try {
                this.recognition.start();
            } catch (e) {
                console.error('[Voice] Start error:', e);
            }
        }
    }

    stop() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
    }

    speak(text) {
        if (!this.synthesis) return;

        // Cancel any ongoing speech
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'vi-VN';
        utterance.rate = 1;
        utterance.pitch = 1;

        this.synthesis.speak(utterance);
    }

    handleCommand(command) {
        console.log('[Voice] Command:', command);

        // Navigation commands
        if (command.includes('trang chủ') || command.includes('home')) {
            this.speak('Đang chuyển đến trang chủ');
            window.location.href = '/';
        }
        else if (command.includes('nghề nghiệp') || command.includes('career')) {
            this.speak('Đang mở trang nghề nghiệp');
            window.location.href = '/nganh-nghe';
        }
        else if (command.includes('học tiếng đức') || command.includes('german tutor')) {
            this.speak('Đang mở trang học tiếng Đức');
            window.location.href = '/german-tutor';
        }
        else if (command.includes('bài test') || command.includes('quiz')) {
            this.speak('Đang mở bài test định hướng nghề nghiệp');
            window.location.href = '/career-quiz';
        }
        else if (command.includes('cộng đồng') || command.includes('forum')) {
            this.speak('Đang mở cộng đồng');
            window.location.href = '/community';
        }
        else if (command.includes('thông báo') || command.includes('notification')) {
            this.speak('Đang mở trang thông báo');
            window.location.href = '/notifications';
        }
        else if (command.includes('liên hệ') || command.includes('contact')) {
            this.speak('Đang mở trang liên hệ');
            window.location.href = '/lien-he';
        }
        else if (command.includes('đăng ký') || command.includes('register')) {
            this.speak('Đang mở trang đăng ký');
            window.location.href = '/dang-ky';
        }
        // Chat command
        else if (command.includes('mở chat') || command.includes('trợ lý')) {
            const chatWindow = document.getElementById('chat-window');
            if (chatWindow) {
                chatWindow.classList.remove('hidden');
                this.speak('Đã mở cửa sổ chat. Bạn có thể hỏi bất cứ điều gì.');
            }
        }
        // Help command
        else if (command.includes('trợ giúp') || command.includes('help')) {
            this.speak('Bạn có thể nói: trang chủ, nghề nghiệp, học tiếng đức, bài test, cộng đồng, thông báo, liên hệ, đăng ký, hoặc mở chat.');
        }
        // Unknown command
        else {
            // Send to chatbot
            const chatInput = document.getElementById('chat-input');
            const chatWindow = document.getElementById('chat-window');

            if (chatInput && chatWindow) {
                chatWindow.classList.remove('hidden');
                chatInput.value = command;
                // Trigger form submit
                document.getElementById('chat-form')?.dispatchEvent(new Event('submit'));
            } else {
                this.speak('Xin lỗi, tôi không hiểu. Hãy nói "trợ giúp" để xem các lệnh.');
            }
        }
    }
}

// Initialize Voice Assistant
const voiceAssistant = new VoiceAssistant();

// ============================================================
// NOTIFICATIONS BELL
// ============================================================

async function updateNotificationBadge() {
    const badge = document.getElementById('notification-badge');
    if (!badge) return;

    try {
        const response = await fetch('/api/notifications');
        const data = await response.json();

        if (data.success && data.unreadCount > 0) {
            badge.textContent = data.unreadCount > 9 ? '9+' : data.unreadCount;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    } catch (error) {
        console.error('[Notifications] Error fetching count:', error);
    }
}

// Update badge on page load
document.addEventListener('DOMContentLoaded', () => {
    updateNotificationBadge();

    // Refresh every 30 seconds
    setInterval(updateNotificationBadge, 30000);
});

// ============================================================
// ANIMATIONS
// ============================================================

// Add CSS for animations if not already present
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    .animate-slide-up { animation: slideUp 0.3s ease-out; }
    
    .voice-active {
        background: linear-gradient(135deg, #ef4444, #dc2626) !important;
        animation: pulse 1.5s infinite;
    }
    
    @keyframes pulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
        50% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
    }
`;
document.head.appendChild(style);
