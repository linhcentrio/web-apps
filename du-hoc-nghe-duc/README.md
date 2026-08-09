# NgheDuc - Du học nghề Đức Platform

> Nền tảng webapp du học nghề Đức với AI Chatbot, tích hợp Hono framework và Cloudflare Pages

## 🌐 URLs

| Environment | URL |
|-------------|-----|
| **Production** | https://du-hoc-nghe-duc.pages.dev |
| **Latest Deploy** | https://f4b17977.du-hoc-nghe-duc.pages.dev |
| **Sandbox** | https://3000-inhet7lmj5684mipknjtz-5c13a017.sandbox.novita.ai |

## ✅ Các tính năng đã hoàn thành

### Pages (Trang web)
| Route | Mô tả | Cover Image |
|-------|-------|-------------|
| `/` | Trang chủ - Hero, Ngành nghề, Lộ trình, FAQ, Form đăng ký | ✅ hero_background |
| `/nganh-nghe` | Danh sách 6 ngành nghề hot | ✅ nganhNgheCover |
| `/lo-trinh` | 2 lộ trình: Ausbildung và Visa §18/2 | ✅ lotrinhCover |
| `/chi-phi` | Chi tiết chi phí và bài toán tài chính | ✅ chiPhiCover |
| `/blog` | Danh sách bài viết | ✅ blogCover |
| `/lien-he` | Thông tin liên hệ và form | ✅ lienHeCover |
| `/dang-ky` | Form đăng ký tư vấn | ✅ dangKyCover |
| `/career-quiz` | AI Career Quiz - 10 câu hỏi định hướng ngành | ✅ careerQuizCover |

### API Routes (Backend)
| Endpoint | Method | Mô tả |
|----------|--------|-------|
| `/api/leads` | POST | Tạo lead mới từ form đăng ký |
| `/api/chat` | POST | AI Chatbot tư vấn |
| `/api/career-quiz` | POST | Xử lý kết quả quiz |
| `/api/health` | GET | Health check |

### Hình ảnh đã tạo (AI-Generated)

#### Logo & Branding
- ✅ `logo` - Logo NgheDuc realistic (German education theme)

#### Career Images (Realistic photos)
- ✅ `nursing_career` - Điều dưỡng trong bệnh viện Đức
- ✅ `hotel_career` - Nhân viên khách sạn 5 sao
- ✅ `mechanic_career` - Kỹ thuật viên cơ khí công nghiệp
- ✅ `electronic_career` - Kỹ thuật viên điện tử
- ✅ `food_career` - Đầu bếp chuyên nghiệp
- ✅ `construction_career` - Công nhân xây dựng

#### Pathway Images
- ✅ `ausbildung` - Lớp học tiếng Đức (Ausbildung pathway)
- ✅ `visa18` - Visa lao động tay nghề

#### Page Cover Images
- ✅ `hero` - Hero background (German cityscape)
- ✅ `lotrinhCover` - Lo trinh page (German language class)
- ✅ `nganhNgheCover` - Nganh nghe page (Students celebrating)
- ✅ `chiPhiCover` - Chi phi page (Student studying)
- ✅ `blogCover` - Blog page (Visa application)
- ✅ `lienHeCover` - Lien he page (Consultation)
- ✅ `dangKyCover` - Dang ky page (Registration)
- ✅ `careerQuizCover` - Career quiz page (Thinking student)

### Tính năng AI (OpenAI GPT-5 Powered)
- ✅ **AI Chatbot** - Powered by GPT-5 với system prompt chuyên biệt về du học nghề Đức
- ✅ **Fallback logic** - Tự động chuyển sang knowledge base khi AI không phản hồi
- ✅ **Conversation history** - Hỗ trợ multi-turn conversation
- ✅ **Career Quiz AI** - AI phân tích câu trả lời và gợi ý ngành phù hợp
- ✅ **Retry logic** - Tự động retry khi API call fail

## 🛠️ Tech Stack

- **Framework**: Hono v4.11 (Lightweight, Edge-optimized)
- **Runtime**: Cloudflare Workers/Pages
- **AI**: OpenAI GPT-5 via Genspark LLM Proxy
- **Frontend**: TailwindCSS (via CDN), FontAwesome
- **Database**: Cloudflare D1 baseline for leads, agency jobs/leads, candidate profiles/applications, with in-memory fallback for local/dev sessions
- **Language**: TypeScript
- **Build**: Vite + @hono/vite-cloudflare-pages

## 📁 Cấu trúc thư mục

```
webapp/
├── src/
│   └── index.tsx          # Main Hono app (routes + API)
├── public/
│   └── static/
│       └── app.js         # Frontend JavaScript
├── dist/                  # Build output
│   └── _worker.js         # Compiled worker
├── ecosystem.config.cjs   # PM2 config (dev)
├── wrangler.jsonc         # Cloudflare Pages + D1 config
├── migrations/            # D1 schema migrations
├── seeds/                 # Local/demo D1 seed data
├── vite.config.ts         # Vite build config
├── tsconfig.json          # TypeScript config
└── package.json
```

## 🚀 Development

```bash
# Install dependencies
npm install

# Build project
npm run build

# Type-check + build
npm run verify

# Apply and seed local D1 database
npm run db:migrate:local
npm run db:seed:local

# Or reset local D1 from scratch
npm run db:reset

# Start local dev server
npm run dev:sandbox

# Or use PM2
pm2 start ecosystem.config.cjs
```

## 🌍 Deploy

```bash
# Build and deploy
npm run deploy:prod

# Or manually
npm run build
npx wrangler pages deploy dist --project-name du-hoc-nghe-duc
```

### Set OpenAI Secrets (Required for AI features)
```bash
# Set API key for production
echo "YOUR_API_KEY" | npx wrangler pages secret put OPENAI_API_KEY --project-name du-hoc-nghe-duc

# Set base URL
echo "https://www.genspark.ai/api/llm_proxy/v1" | npx wrangler pages secret put OPENAI_BASE_URL --project-name du-hoc-nghe-duc
```

For local development, create `.dev.vars` file:
```
OPENAI_API_KEY=your-api-key
OPENAI_BASE_URL=https://www.genspark.ai/api/llm_proxy/v1
```

## 📊 Data Models

### Lead (Đăng ký)
```typescript
{
  id: string;
  name: string;
  phone: string;
  email?: string;
  career?: string;
  message?: string;
  source: string;
  score: number;
  createdAt: string;
}
```

### Career (Ngành nghề)
```typescript
{
  id: string;
  name: string;
  icon: string;
  salary: string;
  duration: string;
  requirement: string;
  description: string;
  color: string;
  image: string;  // CDN URL
}
```

### Images Configuration
```typescript
const images = {
  // Logo
  logo: "...",
  
  // Hero & backgrounds
  hero: "...",
  
  // Career images
  nursing: "...",
  hotel: "...",
  mechanic: "...",
  electronic: "...",
  food: "...",
  construction: "...",
  
  // Pathway images
  ausbildung: "...",
  visa18: "...",
  
  // Page covers
  lotrinhCover: "...",
  nganhNgheCover: "...",
  chiPhiCover: "...",
  blogCover: "...",
  lienHeCover: "...",
  dangKyCover: "...",
  careerQuizCover: "..."
}
```

## ⏳ Trạng thái triển khai

- [x] TypeScript verify script (`npm run verify`) passes locally
- [x] Agency dashboard / Lead CRM / Candidate portal baseline
- [x] Cloudflare D1 schema + local seed file
- [x] `wrangler.jsonc` includes local D1 binding for `DB`
- [x] `/api/leads` persists to D1 when `DB` binding exists, falls back to in-memory store otherwise
- [x] Agency jobs/leads API uses D1 when `DB` binding exists, falls back to in-memory store otherwise
- [x] Candidate profile/application routes use D1 when `DB` binding exists, falls back to in-memory store otherwise
- [x] Demo agency/candidate login looks up users from D1 when available
- [x] Candidate/agency protected routes use role-aware login redirects and 403 home links
- [x] Wrangler compatibility date is aligned with the installed local runtime used by `dev:d1`
- [ ] Replace placeholder `database_id` in `wrangler.jsonc` with the real Cloudflare D1 database ID before production deploy
- [ ] Real auth provider replacing demo cookie login
- [ ] Email/Zalo automation
- [ ] Full candidate document/payment workflow

## 📝 Ghi chú triển khai

1. **17 ảnh AI-generated realistic** được lưu local tại `/public/static/images/`
2. Logo được thay thế bằng ảnh realistic (logo.png) thay vì emoji
3. Mỗi page có hero cover section với ảnh nền riêng
4. Backend hoàn toàn serverless (Edge Workers)
5. Không sử dụng Node.js APIs (fs, path, etc.)
6. Static images được serve qua Cloudflare CDN tại `/static/images/*`

## 🖼️ Static Images (Local Files)

Tất cả 17 ảnh được lưu tại `public/static/images/`:

| File | Mô tả | URL |
|------|-------|-----|
| `logo.png` | Logo NgheDuc | `/static/images/logo.png` |
| `hero.jpg` | Hero background (Brandenburg Gate) | `/static/images/hero.jpg` |
| `nursing.jpg` | Điều dưỡng trong bệnh viện | `/static/images/nursing.jpg` |
| `hotel.jpg` | Nhân viên khách sạn | `/static/images/hotel.jpg` |
| `mechanic.jpg` | Kỹ thuật viên cơ khí | `/static/images/mechanic.jpg` |
| `electronic.jpg` | Kỹ thuật viên điện tử | `/static/images/electronic.jpg` |
| `food.jpg` | Đầu bếp chuyên nghiệp | `/static/images/food.jpg` |
| `construction.jpg` | Công nhân xây dựng | `/static/images/construction.jpg` |
| `ausbildung.jpg` | Lớp học tiếng Đức | `/static/images/ausbildung.jpg` |
| `visa18.jpg` | Visa tại đại sứ quán | `/static/images/visa18.jpg` |
| `cover_nganhnghe.jpg` | Cover trang ngành nghề | `/static/images/cover_nganhnghe.jpg` |
| `cover_lotrinh.jpg` | Cover trang lộ trình | `/static/images/cover_lotrinh.jpg` |
| `cover_chiphi.jpg` | Cover trang chi phí | `/static/images/cover_chiphi.jpg` |
| `cover_blog.jpg` | Cover trang blog | `/static/images/cover_blog.jpg` |
| `cover_lienhe.jpg` | Cover trang liên hệ | `/static/images/cover_lienhe.jpg` |
| `cover_dangky.jpg` | Cover trang đăng ký | `/static/images/cover_dangky.jpg` |
| `cover_careerquiz.jpg` | Cover trang career quiz | `/static/images/cover_careerquiz.jpg` |

---

**Deployment Status**: ✅ Active  
**Last Updated**: 2026-01-18  
**Platform**: Cloudflare Pages
