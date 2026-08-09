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
                body: JSON.stringify({ message })
            });

            const result = await response.json();

            // Remove typing indicator
            typingEl.remove();

            if (result.success) {
                addChatMessage(result.response, 'bot');
            } else {
                addChatMessage('Xin lỗi, có lỗi xảy ra. Vui lòng thử lại!', 'bot');
            }
        } catch (error) {
            typingEl.remove();
            addChatMessage('Xin lỗi, có lỗi xảy ra. Vui lòng thử lại!', 'bot');
        }
    }

    function addChatMessage(text, sender) {
        const msgEl = document.createElement('div');
        msgEl.className = `chat-message flex gap-3 ${sender === 'user' ? 'flex-row-reverse' : ''}`;

        // Convert markdown-like formatting
        const formattedText = text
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

    // Career Quiz Logic
    const quizContainer = document.getElementById('quiz-container');
    const quizResult = document.getElementById('quiz-result');

    if (quizContainer) {
        const questions = [
            {
                question: "Bạn thích làm việc trong môi trường nào?",
                options: [
                    { text: "🏥 Bệnh viện, cơ sở y tế", value: "healthcare" },
                    { text: "🏨 Khách sạn, nhà hàng", value: "hotel" },
                    { text: "🏭 Nhà máy, xưởng sản xuất", value: "industrial" },
                    { text: "🌳 Ngoài trời, công trường", value: "outdoor" }
                ]
            },
            {
                question: "Bạn có tính cách như thế nào?",
                options: [
                    { text: "😊 Nhẹ nhàng, kiên nhẫn, quan tâm người khác", value: "caring" },
                    { text: "🗣️ Hoạt bát, giao tiếp tốt, thích gặp người mới", value: "social" },
                    { text: "🔧 Tỉ mỉ, chính xác, thích làm việc với máy móc", value: "technical" },
                    { text: "💪 Năng động, thích hoạt động thể chất", value: "physical" }
                ]
            },
            {
                question: "Bạn giỏi môn học nào nhất?",
                options: [
                    { text: "🧬 Sinh học, Hóa học", value: "biology" },
                    { text: "🗣️ Ngoại ngữ, Văn học", value: "language" },
                    { text: "🔢 Toán, Vật lý", value: "math" },
                    { text: "🎨 Mỹ thuật, Thủ công", value: "art" }
                ]
            },
            {
                question: "Điều gì quan trọng nhất với bạn trong công việc?",
                options: [
                    { text: "💰 Lương cao và ổn định", value: "salary" },
                    { text: "❤️ Giúp đỡ và chăm sóc người khác", value: "helping" },
                    { text: "🚀 Phát triển kỹ năng và công nghệ", value: "technology" },
                    { text: "⚖️ Cân bằng công việc-cuộc sống", value: "balance" }
                ]
            },
            {
                question: "Bạn xử lý áp lực như thế nào?",
                options: [
                    { text: "😌 Bình tĩnh, kiên nhẫn giải quyết từng bước", value: "calm" },
                    { text: "⚡ Nhanh nhẹn, xử lý nhiều việc cùng lúc", value: "multitask" },
                    { text: "🎯 Tập trung vào một việc đến khi hoàn thành", value: "focus" },
                    { text: "👥 Hợp tác với đồng nghiệp để giải quyết", value: "teamwork" }
                ]
            },
            {
                question: "Bạn muốn làm việc với ai?",
                options: [
                    { text: "👴 Người già, bệnh nhân cần chăm sóc", value: "patients" },
                    { text: "🌍 Khách du lịch từ nhiều quốc gia", value: "tourists" },
                    { text: "🤖 Máy móc, thiết bị công nghệ", value: "machines" },
                    { text: "👷 Đội nhóm công nhân xây dựng", value: "workers" }
                ]
            },
            {
                question: "Bạn thích làm việc vào thời gian nào?",
                options: [
                    { text: "🌅 Ca sáng/chiều cố định", value: "fixed" },
                    { text: "🌙 Không ngại làm ca đêm hoặc cuối tuần", value: "flexible" },
                    { text: "⏰ Giờ hành chính thông thường", value: "office" },
                    { text: "🌤️ Phụ thuộc thời tiết, mùa vụ", value: "seasonal" }
                ]
            },
            {
                question: "Kế hoạch tương lai của bạn?",
                options: [
                    { text: "🏠 Định cư lâu dài tại Đức", value: "settle" },
                    { text: "💵 Tích lũy vốn rồi về Việt Nam", value: "return" },
                    { text: "📈 Thăng tiến lên vị trí quản lý", value: "career" },
                    { text: "🎓 Học lên cao hơn (Đại học)", value: "study" }
                ]
            },
            {
                question: "Bạn sẵn sàng học tiếng Đức đến trình độ nào?",
                options: [
                    { text: "📗 B1 là đủ (trung cấp)", value: "b1" },
                    { text: "📘 Có thể học đến B2 (cao)", value: "b2" },
                    { text: "📕 Sẵn sàng học C1 nếu cần", value: "c1" },
                    { text: "😅 Chỉ muốn học tối thiểu", value: "minimal" }
                ]
            },
            {
                question: "Tình trạng sức khỏe của bạn?",
                options: [
                    { text: "💪 Rất tốt, có thể làm việc nặng", value: "excellent" },
                    { text: "😊 Tốt, phù hợp công việc văn phòng/nhẹ", value: "good" },
                    { text: "🏃 Bình thường, cần tránh việc quá nặng", value: "average" },
                    { text: "🤔 Có bệnh mãn tính nhẹ", value: "chronic" }
                ]
            }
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
                        body: JSON.stringify({ answers })
                    });

                    const result = await response.json();

                    if (result.success) {
                        quizContainer.classList.add('hidden');
                        quizResult.classList.remove('hidden');
                        document.getElementById('result-career').textContent = `${result.result.icon} ${result.result.career}`;
                        document.getElementById('result-description').innerHTML = `
                            <p class="mb-4">${result.result.description}</p>
                            <p class="text-green-600 font-bold">💰 Lương: ${result.result.salary}</p>
                        `;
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
            window.location.href = '/careers';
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
            window.location.href = '/contact';
        }
        else if (command.includes('đăng ký') || command.includes('register')) {
            this.speak('Đang mở trang đăng ký');
            window.location.href = '/register';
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
