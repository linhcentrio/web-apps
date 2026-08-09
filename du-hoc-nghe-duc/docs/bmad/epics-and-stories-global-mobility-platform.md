# BMAD Epics and Stories — Global Career & Migration Platform MVP

BMAD workflow: `bmad-create-epics-and-stories`
Source documents:
- `docs/bmad/product-brief-global-mobility-platform.md`
- `docs/bmad/prd-global-mobility-platform-mvp.md`
- `docs/bmad/architecture-global-mobility-platform.md`

Project: `du-hoc-nghe-duc` / Global Career & Migration Platform
Status: Draft v0.1
Date: 2026-05-03

## Implementation Principles

- Evolve the existing Hono + TypeScript + Cloudflare Pages + D1 app; do not rewrite.
- Keep legacy Germany job routes working while introducing generic `Order` marketplace routes.
- Ship thin vertical slices that can be demoed end-to-end.
- Prefer D1-backed repositories with in-memory fallback for local/dev continuity.
- Scope agency data by agency ID and candidate data by current user/candidate ID.
- AI features must degrade safely when external model access is unavailable.

## Epic Roadmap

| Epic | Name | Outcome | Priority |
|---|---|---|---|
| E1 | Marketplace Foundation | Multi-market data model, seeds, public order discovery | P0 |
| E2 | Candidate Portal and Applications | Candidate profile, apply flow, timeline, checklist | P0 |
| E3 | Agency Order Management | Admin creates, edits, publishes, and closes orders | P0 |
| E4 | Lead CRM and Case Conversion | Counselors manage leads and convert them to applications | P0 |
| E5 | AI Agent and AI Assistance | Candidate chat, lead capture, summaries, recommendations | P1 |
| E6 | RBAC, Analytics, Audit, and Release Readiness | Access controls, tracking, smoke tests, demo readiness | P1 |

---

## Epic E1 — Marketplace Foundation

### Goal

Create the multi-market public marketplace foundation so visitors can discover programs and orders across Germany, Japan, Korea, Taiwan, and the Middle East.

### Business Value

Turns the current Germany-focused brochure/job site into a searchable overseas career marketplace that can generate qualified demand across multiple routes.

### Dependencies

- Existing public site, job data, lead forms, and Cloudflare D1 setup.
- Architecture decisions AD-001, AD-002, AD-003.

### Stories

#### E1-S1 — Add Market, Program, and Order Data Model

As a platform operator, I want first-class market, program, and order data so the platform can represent multi-country opportunities consistently.

Acceptance criteria:
- D1 migration creates `markets`, `programs`, and `orders` tables without deleting legacy `jobs` data.
- `orders` includes market, program, sector, skill level, salary, fee, quantity, deadline, status, badges, and slug fields.
- Repository/helper functions exist for listing, filtering, finding by slug, creating, updating, publishing, and closing orders.
- Existing legacy job routes still load after migration.
- In-memory fallback includes equivalent market/program/order structures for local demo mode.

Implementation notes:
- Map legacy Germany jobs to Germany Ausbildung orders where practical.
- Keep status values explicit: `draft`, `published`, `closed`, `expired`.

#### E1-S2 — Seed Multi-Market Programs and Orders

As a demo user, I want realistic seeded opportunities so the MVP can be evaluated without manual setup.

Acceptance criteria:
- At least 5 markets are seeded: Germany, Japan, South Korea, Taiwan, Middle East.
- At least 6 programs are seeded: Ausbildung, Visa 18b/skilled worker, Japan engineer/Tokutei Ginou, Korea EPS/labor, Taiwan factory/caregiver, Middle East hospitality/construction.
- At least 20 published orders are seeded across all markets.
- Seeded orders include salary, requirements, language, benefits, quantity, deadline, and badges where relevant.
- Seed data works in D1 and in-memory fallback.

#### E1-S3 — Build Public `/orders` Marketplace Page

As a visitor, I want to filter opportunities by country, sector, salary, language, and skill level so I can find realistic routes quickly.

Acceptance criteria:
- `/orders` renders a searchable/filterable list of published orders.
- Filters include market/country, program/visa type, sector, skill level, language requirement, salary range, fee range, and status/deadline.
- Order cards show title, country/city, salary, contract term, quantity, key requirements, badges, and CTAs.
- Empty state explains no matching orders and offers lead/chat CTA.
- Analytics event `search_orders` is emitted or recorded when filters are used.

#### E1-S4 — Build Public `/orders/:slug` Detail Page

As a visitor, I want to inspect an order in detail so I understand requirements, costs, process, and next steps before applying.

Acceptance criteria:
- `/orders/:slug` renders full published order details.
- Page includes eligibility requirements, benefits, fee/cost disclosure, process timeline, required documents, and deadline/status.
- Page shows similar orders from the same market/program/sector.
- Page includes apply CTA, lead form CTA, and AI Q&A prompt seeded with order context.
- Analytics event `view_order_detail` is emitted or recorded.

#### E1-S5 — Add Multi-Market Homepage and Program Landing Pages

As a visitor, I want a clear overview of countries and routes so I can choose the right pathway before browsing orders.

Acceptance criteria:
- Homepage hero supports search/discovery by country, sector, program type, and skill level.
- Homepage includes market cards, route cards, trust blocks, and CTAs for orders, quiz, chat, and phone/Zalo lead capture.
- Program landing pages exist for the PRD-required country/program routes or an equivalent dynamic `/programs/:slug` route.
- Each program page includes fit, requirements, salary/benefits, fees if publishable, timeline, checklist summary, related orders, and lead CTA.
- Existing important public pages remain reachable.

---

## Epic E2 — Candidate Portal and Applications

### Goal

Enable candidates to maintain a mobility profile, apply to orders, and track basic application progress and document readiness.

### Business Value

Creates a candidate self-service loop that reduces counselor follow-up burden and makes the application pipeline visible.

### Dependencies

- E1 order model and published order detail pages.
- Existing candidate auth/profile/dashboard routes.

### Stories

#### E2-S1 — Extend Candidate Profile v2

As a candidate, I want to maintain a complete mobility profile so counselors and matching logic can assess suitable routes.

Acceptance criteria:
- Candidate profile stores full name, phone/Zalo, email, province, date of birth/age, optional gender, education, experience years, skills/certificates, language levels, target countries, target sectors, budget readiness, passport status, and desired departure timeline.
- Candidate profile page lets the candidate view and update these fields.
- Profile updates preserve existing candidate records and do not require all fields to be complete at once.
- Successful save emits or records `profile_updated`.
- Candidate can only view/edit their own profile.

#### E2-S2 — Apply to Published Order

As a candidate, I want to apply to an order so I can enter the recruitment process.

Acceptance criteria:
- Published order detail page offers an apply action.
- Logged-in candidate can create an application linked to the order and candidate profile.
- Non-logged-in visitor is prompted to login/signup or submit lead-first apply information.
- Duplicate active applications for the same candidate/order are prevented or clearly handled.
- Successful application emits or records `candidate_apply_order`.

#### E2-S3 — Candidate Applications Dashboard

As a candidate, I want to see my applications and current stages so I know what is happening next.

Acceptance criteria:
- Candidate dashboard lists the candidate's applications only.
- Each application shows order/program, market, current stage, status, next action, and last updated date.
- Candidate can open an application detail view.
- Empty state links to `/orders` and suggests chat/quiz.
- Stage labels align with the MVP case workflow.

#### E2-S4 — Basic Document Checklist

As a candidate, I want a checklist for each application so I know which documents are missing or approved.

Acceptance criteria:
- New application creates checklist items from the selected program template.
- Checklist statuses support `missing`, `submitted`, `reviewing`, `approved`, and `rejected`.
- Candidate can view checklist status and notes.
- File upload is not required for MVP.
- Document officer/admin updates are reflected in candidate view.

---

## Epic E3 — Agency Order Management

### Goal

Allow agency admins to manage multi-country orders from the agency portal.

### Business Value

Gives agencies the operating tool needed to publish opportunities quickly and keep marketplace supply accurate.

### Dependencies

- E1 data model and repositories.
- Existing agency dashboard and role checks.

### Stories

#### E3-S1 — Agency Orders List and Status Controls

As an agency admin, I want to see all agency orders so I can manage supply and publishing state.

Acceptance criteria:
- Agency dashboard includes an orders list scoped to the current agency.
- List shows market, program, sector, quantity, deadline, status, and applicant/lead counts where available.
- Admin can filter by status and market.
- Admin can publish, close, or reopen allowed orders.
- Non-admin agency roles cannot publish/close unless explicitly permitted.

#### E3-S2 — Create and Edit Order Form

As an agency admin, I want to create and edit order details so opportunities are accurate before publishing.

Acceptance criteria:
- Admin can create draft order with market, program, sector, skill level, salary, fee, quantity, deadline, requirements, benefits, and badges.
- Admin can edit draft and published orders.
- Slug is generated and remains stable unless title collision handling requires suffixing.
- Validation prevents publishing incomplete required fields.
- Changes are agency-scoped and cannot modify another agency's orders.

#### E3-S3 — AI Draft Assist for Order Content

As an agency admin, I want AI to draft order descriptions from structured fields so publishing is faster.

Acceptance criteria:
- Order form provides an AI draft action using entered market/program/sector/salary/requirements context.
- AI output can populate description, requirements, benefits, timeline, and CTA copy.
- Admin must review/save before content is persisted.
- If AI is unavailable, fallback template text is generated and UX remains usable.
- AI copy includes no visa/salary guarantees beyond entered data.

---

## Epic E4 — Lead CRM and Case Conversion

### Goal

Upgrade CRM so counselors can manage multi-channel leads, understand intent, and convert qualified leads into candidate applications/cases.

### Business Value

Connects public acquisition and chatbot capture to agency operations, making lead handling measurable and repeatable.

### Dependencies

- Existing lead API, CRM views, notes, and case workflow.
- E1 orders and E2 applications.

### Stories

#### E4-S1 — Lead Model v2 and Lead Capture Sources

As a counselor, I want leads to include source and intent metadata so I can prioritize follow-up.

Acceptance criteria:
- Lead model supports name, phone/Zalo, email, source, campaign/UTM/page/conversation metadata, interested country/program/order, AI intent summary, eligibility score, stage, owner, and next follow-up date.
- Website forms, order CTAs, quiz, and chat can create leads with source metadata.
- Successful public lead submission emits or records `submit_lead_form` or source-specific equivalent.
- Existing leads remain readable after migration.

#### E4-S2 — Lead List, Pipeline, and Detail Views

As a counselor, I want list, pipeline, and detail CRM views so I can manage follow-up work efficiently.

Acceptance criteria:
- Lead list shows contact info, source, interest, score, stage, owner, and next follow-up.
- Pipeline view groups leads by stage.
- Lead detail shows metadata, notes, conversation summary, interested orders/programs, and activity history where available.
- Counselor can update stage, owner, notes, and next follow-up.
- Stage change emits or records `lead_stage_changed`.

#### E4-S3 — Convert Qualified Lead to Candidate/Application

As a counselor, I want to convert a qualified lead into a candidate and application so operations can continue from CRM to case workflow.

Acceptance criteria:
- Lead detail has a convert action for qualified leads.
- Conversion creates or links candidate profile from lead contact details.
- Conversion attaches selected order/program and creates application/case.
- Conversion avoids duplicate candidate records where phone/email already exists.
- Successful conversion emits or records `lead_converted`.

#### E4-S4 — Case Workflow and Checklist Updates

As a document officer, I want to update case stages and checklist statuses so candidates and counselors see current progress.

Acceptance criteria:
- Agency staff can update application/case stage through the defined workflow: lead/new, consulted, qualified, profile created, documents collecting, interview/order matching, contract signed, visa processing, departure, closed/won/lost.
- Document officer can update checklist item status and notes.
- Candidate dashboard reflects stage and checklist changes.
- Updates are scoped by agency and role.
- Basic audit/activity entry is recorded for stage/checklist changes where existing patterns support it.

---

## Epic E5 — AI Agent and AI Assistance

### Goal

Provide a candidate-facing AI agent grounded in marketplace data and agency-side AI summaries/recommendations.

### Business Value

Improves lead qualification, route discovery, and counselor efficiency while maintaining safe, non-guaranteed advice.

### Dependencies

- E1 program/order data.
- E4 lead metadata and conversations.
- Architecture decision AD-004.

### Stories

#### E5-S1 — Dedicated `/api/agent/chat` Endpoint

As a visitor, I want to ask questions about programs and orders so I can get fast guidance without waiting for a counselor.

Acceptance criteria:
- `/api/agent/chat` accepts user message, optional order/program context, and optional candidate/session context.
- Endpoint grounds answers in market, program, and order data when available.
- Response includes uncertainty/safety language for visa/legal/salary/job availability questions.
- External model failure falls back to deterministic local guidance.
- Existing `/api/chat` remains functional.

#### E5-S2 — Candidate Route Recommendation Chat

As a visitor, I want the AI to ask qualifying questions and recommend suitable routes so I can decide what to explore next.

Acceptance criteria:
- Chat asks for relevant profile signals such as age, education, experience, language, target country, budget, and departure timeline when missing.
- Chat recommends programs/orders with clear reasons and caveats.
- Chat can link to matching `/orders` and `/orders/:slug` pages.
- Chat start emits or records `start_chat`.

#### E5-S3 — Chat Lead Capture and Conversation Summary

As a visitor, I want to leave my phone/Zalo in chat so a counselor can follow up with context.

Acceptance criteria:
- Chat detects or explicitly asks for phone/Zalo when user shows high intent.
- Lead is created with source `chatbot`, page/order/program context, conversation ID, intent, and AI summary.
- Conversation messages and summary are stored where model permits.
- Successful chat lead capture emits or records `chat_lead_captured`.
- User receives a clear handoff message after lead capture.

#### E5-S4 — Agency-Side AI Summary, Score, and Next Action

As a counselor, I want AI-generated summaries and recommendations so I can prioritize leads faster.

Acceptance criteria:
- Lead detail displays AI intent summary, eligibility score, recommended next action, and suggested matching orders.
- Summary and score are generated from lead fields and conversation context when available.
- Counselor can still edit lead stage/notes independently of AI output.
- If AI is unavailable, deterministic scoring based on profile completeness and route fit is shown.
- AI output avoids legal guarantees and is labeled as assistance.

---

## Epic E6 — RBAC, Analytics, Audit, and Release Readiness

### Goal

Harden the MVP for safe demo/production use with role access, tracking, and release validation.

### Business Value

Reduces operational risk and makes the MVP measurable and deployable.

### Dependencies

- All previous epics.
- Existing auth/session and role patterns.

### Stories

#### E6-S1 — Role and Entity Access Hardening

As a platform owner, I want access scoped by role and entity ownership so users cannot access unauthorized data.

Acceptance criteria:
- Candidate routes only expose the current candidate's profile, applications, and checklists.
- Agency routes scope orders, leads, applications, and cases by active agency ID.
- Agency admin can manage orders and users; counselor can manage leads; document officer can update cases/checklists; platform admin can manage global taxonomy/settings where implemented.
- Unauthorized access returns redirect or 403 according to existing app patterns.
- Basic negative-path checks are added for cross-agency/cross-candidate access.

#### E6-S2 — Analytics Events and Activity Logging

As a business operator, I want key funnel actions tracked so I can measure marketplace and CRM performance.

Acceptance criteria:
- MVP supports events: `search_orders`, `view_order_detail`, `submit_lead_form`, `start_chat`, `chat_lead_captured`, `complete_quiz`, `candidate_apply_order`, `profile_updated`, `lead_stage_changed`, `lead_converted`.
- Events include timestamp, source/page where available, actor type, and related order/program/lead/application IDs where relevant.
- Event capture failure does not break user workflows.
- Existing audit/activity patterns are reused where available.

#### E6-S3 — Smoke Tests and Demo Accounts

As a release owner, I want smoke tests and seeded demo users so the MVP can be verified quickly before deployment.

Acceptance criteria:
- Demo accounts exist for candidate, counselor, document officer, agency admin, and platform admin.
- Smoke test checklist covers public order browsing, order detail, lead submit, candidate profile update, apply flow, CRM lead update, lead conversion, checklist update, and AI fallback.
- Seed data supports a complete end-to-end demo without manual database edits.
- Production build/deploy command succeeds locally or documented blockers are captured.

#### E6-S4 — MVP Release Definition of Done

As a project owner, I want a clear release gate so the team knows when the MVP is implementation-complete.

Acceptance criteria:
- Public users can discover multi-country orders and submit/apply.
- Candidate can maintain profile and track applications/checklists.
- Agency can manage orders, leads, and cases.
- AI agent can answer safely and capture leads with fallback behavior.
- Demo data covers Germany, Japan, Korea, Taiwan, and Middle East.
- Production deployment passes smoke tests.

---

## Suggested Build Sequence

1. E1-S1, E1-S2 — data model, repositories, seed data.
2. E1-S3, E1-S4 — public marketplace list/detail.
3. E2-S1, E2-S2 — candidate profile and apply flow.
4. E3-S1, E3-S2 — agency order management.
5. E4-S1, E4-S2 — CRM model/views.
6. E4-S3, E2-S3, E2-S4, E4-S4 — conversion, applications, checklist, case stages.
7. E5-S1, E5-S2, E5-S3, E5-S4 — AI endpoint, chat, lead capture, CRM assistance.
8. E6-S1, E6-S2, E6-S3, E6-S4 — hardening, analytics, smoke tests, release gate.

## MVP Cut Line

Must-have for first production MVP:
- E1 complete.
- E2-S1 through E2-S3 complete; E2-S4 status-only checklist complete.
- E3-S1 and E3-S2 complete; E3-S3 can use deterministic fallback if AI is not ready.
- E4-S1 through E4-S3 complete; E4-S4 basic stage/checklist updates complete.
- E5-S1 and E5-S3 complete with safe fallback; E5-S2/E5-S4 can be lightweight.
- E6-S1 and E6-S3 complete.

Can defer after MVP:
- Rich AI matching beyond rule-based scoring.
- Advanced pipeline reporting.
- Full audit log UI.
- File upload/OCR.
- Social inbox synchronization.
- Payments, contracts, and e-signature.
