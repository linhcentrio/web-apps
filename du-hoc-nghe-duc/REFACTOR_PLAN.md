# Kế hoạch Refactor Du học nghề Đức: Next.js -> Hono/Cloudflare

## Tiến độ hiện tại

### ĐÃ HOÀN THÀNH:
1. ✅ **Data Layer** - 10 data files đã được tạo tại `src/data/`:
   - `site.ts` - Site config, navigation, journey steps, FAQ
   - `careers.ts` - Career fields và career profiles
   - `leads.ts` - Leads data, agencies, consultants, CRUD operations
   - `students.ts` - Student data, timeline, documents, payments
   - `employers.ts` - Employers, job postings, candidates, matching
   - `chatbot.ts` - Knowledge base, intent patterns, chat responses
   - `germanTutor.ts` - 5 scenarios, vocabulary, grammar corrections
   - `careerQuiz.ts` - 10 questions, scoring algorithm
   - `emailTemplates.ts` - Templates, workflows, queue, logs
   - `notifications.ts` - Notifications CRUD
   - `index.ts` - Export all modules

2. ✅ **Types** - `src/types/index.ts` với tất cả interfaces:
   - Lead, Agency, LeadSource, LeadStage
   - User, UserRole
   - Student, GermanLevel, ApplicationStage
   - Document, DocumentType, DocumentStatus
   - TimelineEvent, FinancialStatus, Payment
   - ForumPost, ForumReply, ForumCategory
   - Helper constants (colors, labels)

3. ✅ **i18n** - `src/locales/`:
   - `vi.json` - Tiếng Việt
   - `en.json` - English

### CẦN LÀM TIẾP:

## Task 4: German Tutor Page
Thêm route `/german-tutor` vào `src/index.tsx` trước dòng `export default app`:

```typescript
// German Tutor Page
app.get('/german-tutor', (c) => {
    const content = html`
    <section class="pt-24 pb-16 bg-gradient-to-br from-green-50 to-blue-50">
        <div class="max-w-7xl mx-auto px-4">
            <div class="text-center mb-12">
                <h1 class="text-4xl font-bold mb-4">🇩🇪 Luyện tiếng Đức với AI</h1>
                <p class="text-xl text-gray-600">Thực hành hội thoại theo tình huống thực tế</p>
            </div>
            
            <!-- Scenarios -->
            <div class="grid md:grid-cols-5 gap-4 mb-8">
                <button onclick="selectScenario('hospital')" class="scenario-btn p-4 bg-white rounded-xl shadow hover:shadow-lg transition-all text-center" data-id="hospital">
                    <span class="text-3xl">🏥</span>
                    <p class="font-medium mt-2">Bệnh viện</p>
                    <p class="text-xs text-gray-500">Im Krankenhaus</p>
                </button>
                <button onclick="selectScenario('supermarket')" class="scenario-btn p-4 bg-white rounded-xl shadow hover:shadow-lg transition-all text-center" data-id="supermarket">
                    <span class="text-3xl">🛒</span>
                    <p class="font-medium mt-2">Siêu thị</p>
                    <p class="text-xs text-gray-500">Im Supermarkt</p>
                </button>
                <button onclick="selectScenario('restaurant')" class="scenario-btn p-4 bg-white rounded-xl shadow hover:shadow-lg transition-all text-center" data-id="restaurant">
                    <span class="text-3xl">🍽️</span>
                    <p class="font-medium mt-2">Nhà hàng</p>
                    <p class="text-xs text-gray-500">Im Restaurant</p>
                </button>
                <button onclick="selectScenario('office')" class="scenario-btn p-4 bg-white rounded-xl shadow hover:shadow-lg transition-all text-center" data-id="office">
                    <span class="text-3xl">💼</span>
                    <p class="font-medium mt-2">Văn phòng</p>
                    <p class="text-xs text-gray-500">Im Büro</p>
                </button>
                <button onclick="selectScenario('transport')" class="scenario-btn p-4 bg-white rounded-xl shadow hover:shadow-lg transition-all text-center" data-id="transport">
                    <span class="text-3xl">🚃</span>
                    <p class="font-medium mt-2">Phương tiện</p>
                    <p class="text-xs text-gray-500">Verkehrsmittel</p>
                </button>
            </div>

            <div class="grid lg:grid-cols-3 gap-8">
                <!-- Chat Area -->
                <div class="lg:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div class="bg-gradient-to-r from-green-600 to-blue-600 text-white p-4">
                        <h2 class="font-bold" id="scenario-title">Chọn tình huống để bắt đầu</h2>
                        <p class="text-sm opacity-80" id="scenario-level">Level: --</p>
                    </div>
                    <div id="tutor-messages" class="h-96 overflow-y-auto p-4 space-y-4">
                        <div class="text-center text-gray-500 py-8">
                            <p>👆 Chọn một tình huống ở trên để bắt đầu luyện tập</p>
                        </div>
                    </div>
                    <div class="p-4 border-t">
                        <form id="tutor-form" class="flex gap-2">
                            <input type="text" id="tutor-input" placeholder="Nhập tiếng Đức..." class="flex-1 px-4 py-3 rounded-xl border focus:ring-2 focus:ring-green-500 focus:border-transparent" disabled>
                            <button type="submit" class="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50" disabled>
                                <i class="fas fa-paper-plane"></i>
                            </button>
                        </form>
                    </div>
                </div>

                <!-- Vocabulary Panel -->
                <div class="bg-white rounded-2xl shadow-lg p-6">
                    <h3 class="font-bold text-lg mb-4">📚 Từ vựng</h3>
                    <div id="vocabulary-list" class="space-y-3">
                        <p class="text-gray-500 text-sm">Từ vựng sẽ hiện khi bạn chọn tình huống</p>
                    </div>
                    
                    <h3 class="font-bold text-lg mt-8 mb-4">💡 Cụm từ hữu ích</h3>
                    <div id="useful-phrases" class="space-y-2 text-sm">
                        <div class="p-2 bg-gray-50 rounded"><strong>Wie bitte?</strong> - Xin lỗi, gì cơ?</div>
                        <div class="p-2 bg-gray-50 rounded"><strong>Ich verstehe nicht</strong> - Tôi không hiểu</div>
                        <div class="p-2 bg-gray-50 rounded"><strong>Können Sie wiederholen?</strong> - Bạn có thể lặp lại?</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `
    return c.html(baseLayout(content, "Luyện tiếng Đức với AI - NgheDuc"))
})
```

## Task 5-10: Admin Pages

### Admin Dashboard (`/admin`)
### Admin Leads (`/admin/leads`)
### Admin Email (`/admin/email`)
### Admin Analytics (`/admin/analytics`)
### Admin Documents (`/admin/documents`)
### Admin Templates (`/admin/templates`)
### Admin Payments (`/admin/payments`)

## Task 11: Student Portal (`/student`)

## Task 12: Employer Portal
- `/employer` - Dashboard
- `/employer/login` - Login page
- `/employer/register` - Register page

## Task 13: Community Forum (`/community`)

## Task 14: Notifications (`/notifications`)

## Task 15: New API Routes
```typescript
// German Tutor API
app.post('/api/german-tutor', async (c) => { ... })

// Email APIs
app.get('/api/email/templates', (c) => { ... })
app.post('/api/email/templates', async (c) => { ... })
app.put('/api/email/templates/:id', async (c) => { ... })
app.delete('/api/email/templates/:id', (c) => { ... })
app.get('/api/email/workflows', (c) => { ... })
app.post('/api/email/workflows', async (c) => { ... })
app.put('/api/email/workflows/:id', async (c) => { ... })
app.get('/api/email/queue', (c) => { ... })
app.post('/api/email/queue', async (c) => { ... })
app.get('/api/email/logs', (c) => { ... })

// Notifications APIs
app.get('/api/notifications', (c) => { ... })
app.post('/api/notifications', async (c) => { ... })
app.put('/api/notifications/:id', async (c) => { ... })

// Students APIs
app.get('/api/students', (c) => { ... })
app.get('/api/students/:id', (c) => { ... })
app.put('/api/students/:id', async (c) => { ... })

// Employers & Jobs APIs
app.get('/api/employers', (c) => { ... })
app.get('/api/jobs', (c) => { ... })
app.post('/api/jobs', async (c) => { ... })
app.put('/api/jobs/:id', async (c) => { ... })
```

## Task 16: Enhanced Frontend JS (`public/static/app.js`)
Thêm functions cho:
- German Tutor interactions
- Admin dashboard charts
- Notification bell
- Voice input/output

## Task 17: PWA Support
Tạo files:
- `public/manifest.json`
- `public/sw.js`
- `public/offline.html`

## Task 18: Testing
Test tất cả routes hoạt động đúng.

---

## Cấu trúc file hiện tại

```
du-hoc-nghe-duc/
├── src/
│   ├── index.tsx          # Main app (cần thêm routes)
│   ├── renderer.tsx
│   ├── data/              # ✅ DONE
│   │   ├── index.ts
│   │   ├── site.ts
│   │   ├── careers.ts
│   │   ├── leads.ts
│   │   ├── students.ts
│   │   ├── employers.ts
│   │   ├── chatbot.ts
│   │   ├── germanTutor.ts
│   │   ├── careerQuiz.ts
│   │   ├── emailTemplates.ts
│   │   └── notifications.ts
│   ├── types/             # ✅ DONE
│   │   └── index.ts
│   └── locales/           # ✅ DONE
│       ├── vi.json
│       └── en.json
├── public/
│   └── static/
│       ├── app.js         # Cần enhanced
│       ├── style.css
│       └── images/
└── package.json
```

## Hướng dẫn tiếp tục

1. Mở file `src/index.tsx`
2. Tìm dòng `export default app` (cuối file, khoảng line 2405)
3. Thêm tất cả routes mới TRƯỚC dòng đó
4. Enhanced `public/static/app.js` với JavaScript cho các tính năng mới
5. Tạo PWA files

## Lưu ý quan trọng

- File `src/index.tsx` hiện có ~2400 dòng
- Sử dụng pattern `baseLayout(content, title)` cho tất cả pages
- Import data từ `src/data/` nếu cần (hoặc inline trong file)
- Tất cả routes dùng `c.html()` để return HTML
