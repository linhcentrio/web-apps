# Du Học Nghề Đức Webapp — Product Analysis & Detailed Plan

## 1. Mục tiêu sản phẩm (reframed)
Webapp này không chỉ là landing page/lead gen nữa, mà là **nền tảng trung gian vận hành end-to-end** giữa:
- trung tâm XKLĐ / agency tuyển dụng,
- trung tâm đào tạo tiếng,
- học viên/ứng viên,
- đội sale / tư vấn / hồ sơ / CRM.

Mục tiêu cuối cùng:
1. **Agency có thể đăng nhập và tạo job nhanh bằng AI**
2. **Ứng viên có tài khoản và theo dõi tiến độ hồ sơ thật**
3. **Nền tảng có CRM + automation content/social**

---

## 2. Phân rã yêu cầu theo nhóm tính năng

## A. Portal cho công ty XKLĐ / agency
### Yêu cầu gốc
- công ty đăng nhập
- tạo tin tuyển dụng mới
- chỉ nhập thông tin cơ bản
- AI tự sinh bài đăng hoàn chỉnh
- theo dõi thông tin ứng viên để lại khi chat với AI

### Diễn giải thành tính năng
1. **Agency auth & workspace**
   - đăng ký/đăng nhập
   - hồ sơ công ty
   - quản lý nhiều user trong cùng agency
2. **Job creation with AI assist**
   - form ngắn: nghề, địa điểm, lương, điều kiện, deadline, số lượng
   - AI generate:
     - tiêu đề job
     - mô tả công việc
     - yêu cầu ứng viên
     - quyền lợi
     - CTA apply
3. **Job management**
   - draft / published / paused / archived
   - chỉnh sửa trước/sau khi AI generate
4. **Applicant lead tracking**
   - lưu thông tin ứng viên thu từ chat
   - lưu transcript/chat summary
   - lead scoring / lead stage
5. **Agency dashboard**
   - số job đang mở
   - số lead mới
   - số ứng viên theo stage

---

## B. Portal cho ứng viên / học viên
### Yêu cầu gốc
- ứng viên đăng nhập
- theo dõi tiến độ hồ sơ từ lúc làm hợp đồng, làm hồ sơ, học đến visa bay

### Diễn giải thành tính năng
1. **Candidate account**
   - đăng ký/đăng nhập
   - hồ sơ cá nhân
   - upload giấy tờ cơ bản
2. **Application tracking**
   - applied
   - tư vấn ban đầu
   - ký hợp đồng
   - hoàn thiện hồ sơ
   - học tiếng
   - thi/chứng chỉ
   - nộp visa
   - có visa
   - chờ bay
   - đã bay
3. **Candidate timeline**
   - hiển thị tiến độ theo timeline/checklist
   - yêu cầu giấy tờ còn thiếu
   - lịch hẹn / deadline / ghi chú
4. **Messaging / AI assistant**
   - chatbot hướng dẫn thủ tục
   - hỏi đáp theo stage hồ sơ
   - nhắc việc cần làm tiếp theo

---

## C. CRM và vận hành nội bộ
### Yêu cầu gốc
- webapp là trung gian cho trung tâm XKLĐ + đào tạo tiếng + học viên
- có CRM

### Diễn giải thành tính năng
1. **Lead CRM**
   - lead source
   - lead stage
   - owner tư vấn viên
   - note / follow-up log
2. **Case management**
   - mỗi ứng viên = 1 hồ sơ/case
   - mapping giữa candidate, job, agency, counselor
3. **Document workflow**
   - checklist giấy tờ
   - trạng thái từng loại hồ sơ
4. **Training coordination**
   - lớp học tiếng
   - tình trạng học
   - attendance / kết quả cơ bản (phase sau có thể sâu hơn)
5. **Internal roles**
   - admin platform
   - agency manager
   - counselor/sales
   - hồ sơ/operations
   - trainer
   - candidate

---

## D. AI + Content + Social automation
### Yêu cầu gốc
- tự động đăng bài blog
- tạo post lên Facebook và các kênh social khác

### Diễn giải thành tính năng
1. **AI content generation**
   - generate blog từ job / chủ đề / FAQ
   - generate social post từ job mới / success story / tips
2. **Content calendar**
   - queue nội dung
   - trạng thái: draft / approved / scheduled / published
3. **Social publishing**
   - Facebook trước
   - sau đó mở rộng: Zalo OA, TikTok, Instagram, website blog
4. **Approval flow**
   - AI draft -> human review -> publish
5. **Tracking**
   - nguồn lead từ blog/social nào

---

## 3. Những module cốt lõi cần có
1. **Auth & RBAC**
2. **Agency / workspace management**
3. **Job management + AI content generation**
4. **AI chatbot + lead capture**
5. **Candidate portal + timeline tracking**
6. **CRM / applicant pipeline**
7. **Document & process tracking**
8. **Blog/content automation**
9. **Social post automation**
10. **Admin dashboard / analytics**

---

## 4. Phân phase triển khai thực dụng

## Phase 1 — Core marketplace + lead capture foundation
### Mục tiêu
Xây bản usable đầu tiên cho agency đăng job, AI hỗ trợ tạo mô tả, chatbot thu lead, CRM cơ bản.

### Bao gồm
- auth cơ bản
- agency account
- job CRUD
- AI generate JD
- chatbot thu lead
- CRM lead list
- admin/agency dashboard tối thiểu

### Output
- agency có thể tự tạo job
- user chat với bot để để lại thông tin
- lead được lưu và xem trong dashboard

---

## Phase 2 — Candidate portal + hồ sơ tiến độ
### Mục tiêu
Ứng viên có tài khoản, xem timeline hồ sơ thật.

### Bao gồm
- candidate auth/profile
- application creation
- hồ sơ/timeline stages
- checklist giấy tờ
- basic notifications

### Output
- ứng viên biết đang ở bước nào
- agency/counselor biết hồ sơ đang kẹt ở đâu

---

## Phase 3 — CRM sâu + case management
### Mục tiêu
Quản lý end-to-end mỗi hồ sơ như 1 case thực tế.

### Bao gồm
- ownership / assignment
- notes / follow-up logs
- counselor workflow
- document status
- training status mapping

---

## Phase 4 — Content/blog/social automation
### Mục tiêu
Dùng AI để mở rộng tuyển sinh/tuyển dụng đa kênh.

### Bao gồm
- blog generator
- social draft generator
- content queue
- approval flow
- publish integrations (ưu tiên Facebook)

---

## Phase 5 — Hardening + reporting
### Mục tiêu
Bổ sung báo cáo, audit, role refinement, scale.

### Bao gồm
- analytics / funnel
- audit logs
- SLA / follow-up reminders
- permission refinement
- export/reporting

---

## 5. Data model sơ bộ
### Core entities
- users
- agencies
- agency_members
- candidates
- jobs
- job_posts_ai_versions
- conversations
- leads
- applications
- candidate_cases
- case_stages
- documents
- training_batches
- content_items
- social_posts
- audit_logs

---

## 6. Vai trò người dùng
- **platform_admin**
- **agency_admin**
- **agency_staff / counselor**
- **document_officer**
- **trainer**
- **candidate**

---

## 7. Rủi ro / điểm cần chốt sớm
1. chọn multi-tenant model: 1 agency = 1 workspace
2. chọn auth strategy
3. chọn storage cho document upload
4. chọn kênh chatbot chính ban đầu (web chat, Telegram, Facebook Messenger?)
5. chọn social integration ưu tiên đầu tiên
6. xác định mức tự động của AI:
   - auto-draft
   - hay auto-publish có duyệt

---

## 8. Recommendation thực thi
### Bản MVP đúng nhất nên làm trước
**MVP = Phase 1 + một phần Phase 2**

Cụ thể:
1. Agency login
2. Job creation + AI-generated posting
3. Chatbot thu lead ứng viên
4. CRM lead dashboard
5. Candidate account
6. Candidate timeline cơ bản

Lý do:
- chạm đúng core value
- có data thật để vận hành
- chưa bị ôm quá sớm phần social/blog sâu

---

## 9. Backlog ưu tiên đề xuất
### P0
- auth + roles
- agency CRUD
- job CRUD
- AI job post generation
- chatbot lead capture
- lead CRM list/detail
- candidate profile
- candidate application timeline

### P1
- document checklist
- notifications
- case assignment
- conversation summary
- dashboard analytics cơ bản

### P2
- blog generator
- social queue
- Facebook publishing
- training module sâu
- advanced reporting

---

## 10. Next step cụ thể
1. chốt product scope MVP
2. chốt data model & RBAC
3. chốt architecture / repo structure
4. chốt Phase 1 implementation plan theo sprint
5. rồi mới `/autopilot` code bằng Codex 5.3

