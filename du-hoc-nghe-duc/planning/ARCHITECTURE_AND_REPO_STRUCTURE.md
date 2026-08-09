# Du Học Nghề Đức — Architecture + Repo Structure

## MVP architecture
### Frontend
- Web app cho agency + candidate + admin shell
- Prefer React/Vite nếu repo hiện tại đã theo hướng này

### Backend/API
- Hono API (repo hiện tại đã có dấu hiệu dùng Hono/Workers)
- Auth
- Jobs API
- Leads API
- Chatbot API
- Applications/Cases API

### AI layer
- Job-post generator
- Chat lead extractor
- Conversation summarizer

### Data/storage
- DB: D1 hoặc Postgres/Supabase (cần chốt khi implement)
- Blob storage cho documents về sau

## Recommended repo structure
### Option A — keep single repo, modularize
- apps/web
- apps/api
- packages/shared-types
- packages/ai-prompts
- packages/domain
- packages/crm
- packages/chatbot
- docs

### Option B — nếu giữ repo hiện tại nhẹ, tạo progressive structure trong repo hiện có
- src/web/
- src/api/
- src/domain/
- src/ai/
- src/crm/
- src/auth/

## Recommendation
Do repo hiện tại đã có artifact và Hono pieces, nên trước mắt:
- giữ **single repo**
- modularize dần theo domain
- chưa cần tách multi-repo quá sớm

## Core service boundaries
1. Auth service
2. Agency/jobs service
3. Lead/CRM service
4. Candidate case/timeline service
5. AI generation/extraction service
