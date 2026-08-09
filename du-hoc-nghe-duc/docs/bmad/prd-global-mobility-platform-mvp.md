# PRD — Global Career & Migration Platform MVP

BMAD agents: Mary (BA) + John (PM)
Date: 2026-05-03
Project: `du-hoc-nghe-duc`
Status: Draft v0.1

## 1. Product Summary

Build a multi-country web app for overseas study, labor export, skilled work visas, and migration pathways. The MVP upgrades the current German vocational-study site into a marketplace + CRM + candidate portal + AI agent platform.

The MVP must let candidates discover opportunities, get AI-assisted guidance, submit leads/applications, and track basic progress. Agencies must manage orders, leads, candidates, and case workflow from one dashboard.

## 2. Goals

### Business Goals

- Expand beyond Germany vocational study into multi-market overseas career mobility.
- Generate and qualify more leads from web, chatbot, quiz, and social campaigns.
- Create a scalable operating platform for agency teams.
- Position the product as a job/order marketplace, not a static brochure site.

### User Goals

- Candidate can find a realistic route by country, job type, salary, fee, and eligibility.
- Candidate can apply and track application progress.
- Counselor can see lead intent, source, and AI summary quickly.
- Agency admin can publish and manage opportunities/orders.

## 3. MVP In Scope

### A. Public Discovery Site

#### A1. Multi-market homepage

Must support:

- Hero search for country, sector, visa/program type, and skill level.
- Market cards: Germany, Japan, South Korea, Taiwan, Middle East.
- Route cards: study-work, labor export, engineer/skilled, visa 18b, settlement.
- Trust blocks: verified orders, transparent process, counselor support, candidate timeline.
- CTA: search orders, take quiz, chat with AI, leave phone/Zalo.

#### A2. Program landing pages

Create at least these routes or equivalent dynamic pages:

- Germany Ausbildung.
- Germany Visa 18b / skilled worker.
- Japan engineer and Tokutei Ginou.
- Korea EPS/labor.
- Taiwan factory/caregiver.
- Middle East hospitality/construction.

Each page must include:

- Who it fits.
- Requirements.
- Salary/benefits range.
- Estimated fees/costs if publishable.
- Timeline.
- Document checklist summary.
- Related orders.
- Lead CTA.

#### A3. Order marketplace

New route: `/orders`.

Filters:

- Country/market.
- Program/visa type.
- Sector/category.
- Skill level: low, mid, high, engineer/professional.
- Language requirement.
- Salary range.
- Fee range if available.
- Deadline/status.

Order card fields:

- Title.
- Country/city.
- Salary.
- Contract term.
- Quantity.
- Requirements.
- Badges: verified, urgent, no-language, high-salary, settlement-path.
- CTA: detail/apply/chat.

#### A4. Order detail page

New route: `/orders/:slug`.

Must show:

- Full job/order details.
- Eligibility requirements.
- Benefits and cost information.
- Process timeline.
- Required documents.
- Similar orders.
- Apply form or candidate login CTA.
- AI Q&A prompt seeded with order context.

### B. Candidate Portal

#### B1. Candidate profile v2

Extend profile to include:

- Full name, phone/Zalo, email, province.
- Age/date of birth, gender optional.
- Education level.
- Work experience years.
- Skills/certificates.
- Language levels: German, Japanese, Korean, English, Chinese/other.
- Target countries.
- Target sectors.
- Budget/financial readiness.
- Passport status.
- Desired departure timeline.

#### B2. Applications

Candidate can:

- Apply to an order/program.
- See list of applications.
- See current stage.
- See next action.

#### B3. Basic document checklist

For each application, show checklist items generated from program type:

- Identity documents.
- Education certificates.
- Language certificates.
- Work experience proof.
- Health certificate.
- Passport.
- Visa-specific documents.

MVP can store status only; file upload can be Phase 2.

### C. Agency Portal

#### C1. Order management

Agency admin can:

- Create/edit draft order.
- Publish/close order.
- Set market, program type, sector, skill level, salary, fee, quantity, deadline.
- Use AI assist to draft content.

#### C2. Lead CRM v2

Lead fields:

- Name, phone/Zalo, email.
- Source: website form, chatbot, quiz, Facebook, Zalo, TikTok, referral, hotline.
- Source metadata: campaign, UTM, page, conversation ID.
- Interested country/program/order.
- AI intent summary.
- Eligibility score.
- Stage.
- Owner counselor.
- Next follow-up date.

Views:

- List view.
- Pipeline by stage.
- Lead detail page.

#### C3. Convert lead to candidate/case

MVP conversion:

- Create candidate profile from lead.
- Attach chosen order/program.
- Create application/case.

#### C4. Case workflow

Stages:

1. Lead/new.
2. Consulted.
3. Qualified.
4. Profile created.
5. Documents collecting.
6. Interview/order matching.
7. Contract signed.
8. Visa processing.
9. Departure.
10. Closed/won/lost.

### D. AI Chatbot / Agent

#### D1. Candidate-facing AI agent

Capabilities:

- Answer questions about countries/programs/orders.
- Ask qualifying questions.
- Recommend suitable routes based on profile or chat.
- Capture phone/Zalo and create lead.
- Escalate to counselor when uncertain or high-intent.

Grounding rules:

- Use program/order data first.
- If data missing, explain uncertainty and suggest counselor contact.
- Do not guarantee visa approval, salary, or job availability.

#### D2. Agency-side AI assistant

Capabilities:

- Lead summary.
- Eligibility score.
- Recommended next action.
- Suggested matching orders.
- Follow-up message draft.

## 4. Out of Scope for MVP

- Online payments.
- Employer portal.
- Full document upload/OCR.
- Contract/e-signature.
- Native mobile app.
- Full social inbox sync.
- Automated visa legal decisioning.

## 5. Roles and Permissions

| Role | Permissions |
|---|---|
| Candidate | View profile, orders, own applications, own checklist. |
| Counselor | View assigned/all leads depending agency policy, update lead stage/notes, convert lead. |
| Document Officer | View cases/applications, update checklist and case stages. |
| Agency Admin | Manage orders, leads, cases, users in agency, reports. |
| Platform Admin | Manage markets, taxonomy, agencies, global settings, audit, AI config. |

## 6. Data Model Changes

### New/Changed Entities

#### Market

- `id`
- `code`: germany, japan, korea, taiwan, middle_east
- `name`
- `status`

#### Program

- `id`
- `marketId`
- `type`: ausbildung, visa_18b, engineer, eps, tokutei, factory, hospitality, other
- `name`
- `description`
- `requirements`
- `timeline`
- `documentChecklistTemplate`

#### Order

Replace/extend current `Job`.

- `id`
- `agencyId`
- `marketId`
- `programId`
- `title`
- `slug`
- `country`
- `city`
- `sector`
- `skillLevel`
- `visaType`
- `salaryMin`, `salaryMax`, `salaryCurrency`
- `feeMin`, `feeMax`, `feeCurrency`, `feeDisclosureLevel`
- `quantity`
- `genderRequirement`
- `ageMin`, `ageMax`
- `educationRequirement`
- `languageRequirement`
- `experienceRequirement`
- `benefits`
- `contractTerm`
- `deadline`
- `status`
- `badges`

#### CandidateProfile Extension

- `dob`
- `gender`
- `targetCountries`
- `targetSectors`
- `workExperienceYears`
- `skills`
- `certificates`
- `languageLevels`
- `budgetRange`
- `passportStatus`
- `departureTimeline`

#### Conversation

- `id`
- `leadId`
- `candidateId`
- `channel`
- `messagesJson`
- `aiSummary`
- `intent`
- `createdAt`

#### DocumentChecklistItem

- `id`
- `applicationId`
- `type`
- `title`
- `status`: missing, submitted, reviewing, approved, rejected
- `note`

## 7. User Stories

### Epic 1 — Public Marketplace

- As a visitor, I can filter opportunities by country, sector, salary, language, and skill level.
- As a visitor, I can view order details and understand requirements before applying.
- As a visitor, I can submit my phone/Zalo from any order detail page.

### Epic 2 — Candidate Portal

- As a candidate, I can update a complete mobility profile.
- As a candidate, I can apply to a suitable order.
- As a candidate, I can see my application timeline and next action.
- As a candidate, I can see a basic document checklist.

### Epic 3 — Agency CRM

- As a counselor, I can see all new leads with source, intent, and score.
- As a counselor, I can update lead stage and notes.
- As a counselor, I can convert a qualified lead into a candidate/application.
- As a document officer, I can update case stage and checklist status.

### Epic 4 — Order Management

- As an agency admin, I can create and publish a multi-country order.
- As an agency admin, I can close expired orders.
- As an agency admin, I can use AI to draft order content.

### Epic 5 — AI Agent

- As a visitor, I can ask questions and receive route recommendations.
- As a visitor, I can leave phone/Zalo in chat and become a lead.
- As a counselor, I can read AI summary and next-action suggestion.
- As a counselor, I can see recommended orders for each lead.

## 8. Acceptance Criteria

### Marketplace

- `/orders` loads with at least 20 seeded orders across 5 markets.
- Filters update visible results without page reload if frontend JS is added; server-rendered filters acceptable for MVP.
- Order detail page includes apply CTA and lead CTA.

### Candidate

- Candidate can login with demo account.
- Candidate can update extended profile.
- Candidate can apply to a published order.
- Candidate dashboard shows applications and stages.

### Agency

- Agency admin can create and publish an order.
- Counselor can view leads from form/chatbot/quiz/source metadata.
- Lead detail shows AI summary field.
- Lead can be converted into candidate/application.

### AI

- Chatbot answers from program/order context when available.
- Chatbot creates lead when user provides phone/Zalo.
- AI response includes safe disclaimer for visa/legal uncertainty.
- If external model fails, fallback still works and does not break UX.

## 9. Analytics Events

- `search_orders`
- `view_order_detail`
- `submit_lead_form`
- `start_chat`
- `chat_lead_captured`
- `complete_quiz`
- `candidate_apply_order`
- `profile_updated`
- `lead_stage_changed`
- `lead_converted`

## 10. Phased Delivery Plan

### Phase 1 — Multi-market Foundation

- Add Market/Program/Order data model.
- Seed multi-country programs and orders.
- Redesign homepage for multi-market positioning.
- Build `/orders` and `/orders/:slug`.
- Update candidate profile fields.

### Phase 2 — CRM and Applications

- Upgrade lead model with source metadata and intent fields.
- Create lead detail page.
- Implement lead-to-candidate/application conversion.
- Add basic document checklist.
- Upgrade agency dashboard reporting.

### Phase 3 — AI Agent v1

- Create dedicated `/api/agent/chat` endpoint.
- Add order/program search grounding.
- Add lead capture from chat.
- Add agency-side summary/scoring/recommendation fields.
- Add admin-editable system prompt/policies later if needed.

### Phase 4 — Integrations and Trust

- Facebook/Zalo/TikTok webhooks or semi-automated inbox ingestion.
- File upload and document status.
- Appointment scheduling.
- Audit logs and role hardening.

## 11. Technical Notes for Current Codebase

Current app is Hono + TypeScript + Vite on Cloudflare Pages with D1. Existing routes and concepts can be evolved instead of rewritten.

Recommended migration path:

1. Keep existing `Job` routes working but add new `Order` entity and `/orders` public routes.
2. Map legacy Germany jobs into Germany Ausbildung orders.
3. Extend candidate profile without breaking current records.
4. Add D1 migrations for new tables.
5. Seed data in migrations and in-memory store for local/dev fallback.
6. Add agent endpoint separately from current `/api/chat` to avoid breaking existing widget.

## 12. Open Questions

1. Should the brand remain `Nghề Đức` or become a broader brand for all countries?
2. Which country/program must be production-ready first?
3. Can fee ranges be shown publicly?
4. Should candidates create accounts before applying, or can lead-first apply remain default?
5. Should employers/partners be hidden behind agency admin for MVP?
6. Which CRM pipeline stages match the agency's real operation?

## 13. MVP Definition of Done

- Public users can discover multi-country orders and submit/apply.
- Candidate can maintain profile and track applications.
- Agency can manage orders, leads, and cases.
- AI agent can answer safely and capture leads.
- Demo data covers Germany, Japan, Korea, Taiwan, Middle East.
- Production deployment passes smoke tests.
