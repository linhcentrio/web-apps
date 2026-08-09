# DH Nghề Đức - Hướng dẫn Deploy Production

## Thông tin dự án

| Mục | Giá trị |
|-----|---------|
| **Tên dự án** | DH Nghề Đức (Du học nghề Đức) |
| **Production URL** | https://du-hoc-nghe-duc.pages.dev |
| **Cloudflare Project Name** | `du-hoc-nghe-duc` |
| **Framework** | Hono + Vite + TypeScript |
| **Platform** | Cloudflare Pages |

---

## PHẦN 1: KHỞI TẠO MÔI TRƯỜNG (Lần đầu tiên)

### 1.1. Tạo project Hono mới

```bash
# Di chuyển về home directory
cd /home/user

# Tạo project Hono với template Cloudflare Pages
npm create -y hono@latest webapp -- --template cloudflare-pages --install --pm npm

# Di chuyển vào project
cd /home/user/webapp
```

### 1.2. Khởi tạo Git repository

```bash
cd /home/user/webapp

# Khởi tạo git
git init

# Tạo .gitignore
cat > .gitignore << 'EOF'
# Dependencies
node_modules/

# Build output
dist/

# Wrangler
.wrangler/

# Environment files
.env
.env.production
.dev.vars

# Logs
logs/
*.log
npm-debug.log*

# IDE
.vscode/
.idea/

# OS
.DS_Store
EOF

# Commit lần đầu
git add .
git commit -m "Initial commit"
```

### 1.3. Cấu hình wrangler.jsonc

```bash
cd /home/user/webapp

cat > wrangler.jsonc << 'EOF'
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "du-hoc-nghe-duc",
  "compatibility_date": "2024-12-01",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": "./dist"
}
EOF
```

### 1.4. Tạo file .dev.vars cho development (OpenAI API)

```bash
cd /home/user/webapp

# Lấy API key từ config (nếu có sẵn)
API_KEY=$(grep 'api_key:' ~/.genspark_llm.yaml | awk '{print $2}')

# Tạo file .dev.vars
cat > .dev.vars << EOF
OPENAI_API_KEY=${API_KEY}
OPENAI_BASE_URL=https://www.genspark.ai/api/llm_proxy/v1
EOF

# Kiểm tra
cat .dev.vars
```

### 1.5. Tạo ecosystem.config.cjs cho PM2

```bash
cd /home/user/webapp

cat > ecosystem.config.cjs << 'EOF'
module.exports = {
  apps: [
    {
      name: 'dh-nghe-duc',
      script: 'npx',
      args: 'wrangler pages dev dist --ip 0.0.0.0 --port 3000',
      env: {
        NODE_ENV: 'development',
        PORT: 3000
      },
      watch: false,
      instances: 1,
      exec_mode: 'fork'
    }
  ]
}
EOF
```

---

## PHẦN 2: BUILD VÀ CHẠY LOCAL

### 2.1. Build project

```bash
cd /home/user/webapp

# Build
npm run build

# Kiểm tra output
ls -la dist/
```

### 2.2. Chạy development server với PM2

```bash
# Dừng process cũ trên port 3000 (nếu có)
fuser -k 3000/tcp 2>/dev/null || true

# Chờ 1 giây
sleep 1

# Start với PM2
cd /home/user/webapp && pm2 start ecosystem.config.cjs

# Kiểm tra status
pm2 list

# Xem logs
pm2 logs dh-nghe-duc --nostream
```

### 2.3. Test local

```bash
# Chờ server khởi động
sleep 3

# Test homepage
curl -s http://localhost:3000 | head -20

# Test API health
curl -s http://localhost:3000/api/health

# Test AI chatbot
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Xin chào"}'
```

### 2.4. Restart/Stop PM2

```bash
# Restart
cd /home/user/webapp && pm2 restart dh-nghe-duc

# Stop
pm2 stop dh-nghe-duc

# Delete
pm2 delete dh-nghe-duc

# Restart với clean port
fuser -k 3000/tcp 2>/dev/null || true
sleep 1
cd /home/user/webapp && pm2 restart dh-nghe-duc
```

---

## PHẦN 3: SETUP CLOUDFLARE API KEY

### 3.1. Setup Cloudflare API Token (Bắt buộc trước khi deploy)

```bash
# Gọi tool setup_cloudflare_api_key trong Claude
# Tool này sẽ:
# - Lấy API token từ user config
# - Validate token
# - Lưu vào ~/.bashrc dưới dạng CLOUDFLARE_API_TOKEN

# SAU KHI setup thành công, verify:
source ~/.bashrc
echo $CLOUDFLARE_API_TOKEN

# Test authentication
npx wrangler whoami
```

**Nếu setup_cloudflare_api_key thất bại:**
- Hướng dẫn user vào **Deploy tab** trong Genspark để cấu hình Cloudflare API key
- Không thể deploy nếu chưa có API key

### 3.2. Kiểm tra Cloudflare authentication

```bash
cd /home/user/webapp

# Verify đã login
npx wrangler whoami

# Output mong đợi:
# Getting User settings...
# 👋 You are logged in with an API Token, associated with the email xxx@xxx.com
```

---

## PHẦN 4: DEPLOY LÊN CLOUDFLARE PAGES

### 4.1. Tạo Cloudflare Pages project (Lần đầu tiên)

```bash
cd /home/user/webapp

# Tạo project trên Cloudflare Pages
npx wrangler pages project create du-hoc-nghe-duc \
  --production-branch main \
  --compatibility-date 2024-01-01
```

### 4.2. Build và Deploy

```bash
cd /home/user/webapp

# Build project
npm run build

# Deploy lên Cloudflare Pages
npx wrangler pages deploy dist --project-name du-hoc-nghe-duc

# Output mong đợi:
# ✨ Deployment complete! Take a peek over at https://xxxxx.du-hoc-nghe-duc.pages.dev
```

### 4.3. Set Production Secrets (OpenAI API)

```bash
cd /home/user/webapp

# Lấy API key
API_KEY=$(grep 'api_key:' ~/.genspark_llm.yaml | awk '{print $2}')

# Set OPENAI_API_KEY secret
echo "$API_KEY" | npx wrangler pages secret put OPENAI_API_KEY --project-name du-hoc-nghe-duc

# Set OPENAI_BASE_URL secret
echo "https://www.genspark.ai/api/llm_proxy/v1" | npx wrangler pages secret put OPENAI_BASE_URL --project-name du-hoc-nghe-duc

# Verify secrets đã được set
npx wrangler pages secret list --project-name du-hoc-nghe-duc
```

### 4.4. Test Production

```bash
# Test homepage
curl -s https://du-hoc-nghe-duc.pages.dev | head -20

# Test API health
curl -s https://du-hoc-nghe-duc.pages.dev/api/health

# Test AI chatbot (SAU KHI đã set secrets)
curl -X POST https://du-hoc-nghe-duc.pages.dev/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Xin chào"}'

# Test các trang
curl -s https://du-hoc-nghe-duc.pages.dev/nganh-nghe | grep -o "Ngành nghề" | head -1
curl -s https://du-hoc-nghe-duc.pages.dev/blog | grep -c 'card-hover'
curl -s https://du-hoc-nghe-duc.pages.dev/login | grep -o "Đăng nhập" | head -1
```

---

## PHẦN 5: GITHUB INTEGRATION (Tùy chọn)

### 5.1. Setup GitHub Environment

```bash
# Gọi tool setup_github_environment trong Claude
# Tool này sẽ:
# - Cấu hình git credentials
# - Setup gh CLI authentication
```

### 5.2. Push code lên GitHub

```bash
cd /home/user/webapp

# Thêm remote (thay YOUR_USERNAME và YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push code
git push -f origin main
```

---

## PHẦN 6: CÁC LỆNH THƯỜNG DÙNG

### 6.1. Development workflow

```bash
# 1. Chỉnh sửa code trong src/index.tsx

# 2. Build
cd /home/user/webapp && npm run build

# 3. Restart local server
pm2 restart dh-nghe-duc

# 4. Test local
curl http://localhost:3000

# 5. Deploy production
npx wrangler pages deploy dist --project-name du-hoc-nghe-duc

# 6. Commit changes
git add . && git commit -m "Your commit message"
```

### 6.2. Troubleshooting commands

```bash
# Xem PM2 logs
pm2 logs dh-nghe-duc --nostream

# Kill port 3000
fuser -k 3000/tcp

# Clean build
rm -rf dist/ && npm run build

# Check wrangler version
npx wrangler --version

# List Cloudflare pages projects
npx wrangler pages project list

# List deployments
npx wrangler pages deployment list --project-name du-hoc-nghe-duc
```

### 6.3. Rollback deployment

```bash
# List deployments để lấy deployment ID
npx wrangler pages deployment list --project-name du-hoc-nghe-duc

# Rollback về deployment cụ thể (thay DEPLOYMENT_ID)
npx wrangler pages deployment rollback DEPLOYMENT_ID --project-name du-hoc-nghe-duc
```

---

## PHẦN 7: CẤU TRÚC PROJECT

```
webapp/
├── src/
│   └── index.tsx          # Main Hono app (routes + API)
├── public/
│   └── static/
│       ├── images/        # 17 AI-generated images
│       ├── app.js         # Frontend JavaScript
│       └── style.css      # Custom CSS
├── dist/                  # Build output (auto-generated)
│   ├── _worker.js         # Compiled worker
│   └── _routes.json       # Routes config
├── .dev.vars              # Local env vars (KHÔNG commit)
├── .gitignore
├── ecosystem.config.cjs   # PM2 config
├── package.json
├── tsconfig.json
├── vite.config.ts
├── wrangler.jsonc         # Cloudflare config
└── README.md
```

---

## PHẦN 8: ENVIRONMENT VARIABLES

### Production (Cloudflare Secrets)

| Variable | Mô tả | Cách set |
|----------|-------|----------|
| `OPENAI_API_KEY` | API key cho OpenAI | `wrangler pages secret put` |
| `OPENAI_BASE_URL` | Base URL cho OpenAI proxy | `wrangler pages secret put` |

### Development (.dev.vars)

```env
OPENAI_API_KEY=your-api-key
OPENAI_BASE_URL=https://www.genspark.ai/api/llm_proxy/v1
```

---

## PHẦN 9: ROUTES REFERENCE

### Frontend Routes

| Route | Mô tả |
|-------|-------|
| `/` | Trang chủ |
| `/nganh-nghe` | 6 ngành nghề (grid 3x2) |
| `/lo-trinh` | Lộ trình du học |
| `/chi-phi` | Chi phí |
| `/blog` | Blog 9 bài (grid 3x3) |
| `/lien-he` | Liên hệ |
| `/dang-ky` | Đăng ký tư vấn |
| `/career-quiz` | Quiz tìm ngành |
| `/login` | Đăng nhập |
| `/login?role=admin` | Đăng nhập Admin |
| `/login?role=student` | Đăng nhập Học viên |
| `/login?role=partner` | Đăng nhập Đối tác |
| `/register/partner` | Đăng ký Đối tác |
| `/admin/dashboard` | Admin Dashboard (demo) |
| `/student/dashboard` | Student Portal (demo) |
| `/partner/dashboard` | Partner Portal (demo) |

### API Routes

| Route | Method | Mô tả |
|-------|--------|-------|
| `/api/chat` | POST | AI Chatbot |
| `/api/career-quiz` | POST | Career Quiz AI |
| `/api/leads` | POST | Tạo lead mới |
| `/api/health` | GET | Health check |

---

## PHẦN 10: QUICK DEPLOY CHECKLIST

```bash
# ✅ Checklist deploy nhanh

# 1. Setup Cloudflare API (chỉ lần đầu)
# Gọi tool: setup_cloudflare_api_key

# 2. Build
cd /home/user/webapp && npm run build

# 3. Deploy
npx wrangler pages deploy dist --project-name du-hoc-nghe-duc

# 4. Set secrets (chỉ lần đầu hoặc khi thay đổi)
API_KEY=$(grep 'api_key:' ~/.genspark_llm.yaml | awk '{print $2}')
echo "$API_KEY" | npx wrangler pages secret put OPENAI_API_KEY --project-name du-hoc-nghe-duc
echo "https://www.genspark.ai/api/llm_proxy/v1" | npx wrangler pages secret put OPENAI_BASE_URL --project-name du-hoc-nghe-duc

# 5. Test
curl https://du-hoc-nghe-duc.pages.dev/api/health

# 6. Commit
git add . && git commit -m "Deploy update"
```

---

## Ghi chú quan trọng

1. **LUÔN gọi `setup_cloudflare_api_key`** trước khi deploy trong session mới
2. **LUÔN build trước khi deploy**: `npm run build`
3. **Secrets chỉ cần set 1 lần** (trừ khi API key thay đổi)
4. **Sử dụng PM2** cho development, KHÔNG chạy `npm run dev` trực tiếp
5. **Port 3000** là mặc định, luôn clean port trước khi start

---

*Tài liệu tạo: 2026-01-18*
*Production URL: https://du-hoc-nghe-duc.pages.dev*
