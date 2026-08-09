---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments:
  - docs/bmad/product-brief-global-mobility-platform.md
  - docs/bmad/prd-global-mobility-platform-mvp.md
workflowType: architecture
project_name: du-hoc-nghe-duc / Global Career & Migration Platform
user_name: Linh
date: 2026-05-03
---

# Architecture Decision Document — Global Career & Migration Platform

BMAD workflow: `bmad-create-architecture`
Status: Draft v0.1

## 1. Architecture Goals

The architecture must evolve the existing Hono + Vite + TypeScript + Cloudflare Pages + D1 MVP into a multi-country platform for overseas study, labor export, skilled migration, and settlement pathways.

Primary goals:

- Keep the current production app running while adding multi-market capabilities.
- Introduce marketplace concepts: Market, Program, Order, Application, Document Checklist.
- Preserve agency CRM, candidate portal, lead capture, and role-based dashboards.
- Add a dedicated AI agent layer grounded in platform data.
- Support fast demo iteration with seed/mock data and D1 migrations.
- Avoid a rewrite until validated by product usage.

## 2. Existing System Baseline

Current stack:

- Runtime/framework: Hono on Cloudflare Pages Functions.
- Frontend rendering: server-rendered HTML with Tailwind CDN and light client JavaScript.
- Language: TypeScript.
- Database: Cloudflare D1 with in-memory store fallback.
- Auth: demo cookie/session and role checks.
- Current roles: platform admin, agency admin, counselor, document officer, candidate.
- Current modules: public pages, career quiz, chatbot, lead API, agency dashboard/jobs/leads/cases, candidate dashboard/profile/jobs/apply.

Key baseline constraint: current `Job` entity is Germany-centric (`locationGermany`) and should be evolved into a more generic `Order` model while keeping legacy job routes working.

## 3. Target Architecture Overview

```text
Visitor / Candidate / Agency Staff
        |
        v
Cloudflare Pages + Hono App
        |
        +-- Public Site: home, programs, orders, content, quiz
        +-- Candidate Portal: profile, applications, checklist, timeline
        +-- Agency Portal: orders, leads, cases, dashboard
        +-- Admin Platform: taxonomy, agencies, AI config (later)
        +-- API Layer: leads, orders, applications, agent
        |
        v
Cloudflare D1
        |
        +-- Markets / Programs / Orders
        +-- Leads / Conversations / Candidates
        +-- Applications / Checklist Items / Case Notes
        +-- Users / Agencies / RBAC / Audit
        |
        v
AI Agent Adapter
        |
        +-- Data grounding from D1 repositories
        +-- External model/router when available
        +-- Safe local fallback knowledge base
```

## 4. Core Architectural Decisions

### AD-001: Evolutionary Architecture, Not Rewrite

Decision: keep Hono + Cloudflare Pages + D1 for MVP and add new modules incrementally.

Rationale:

- Existing deployment path already works.
- D1 is sufficient for early marketplace/CRM workloads.
- Server-rendered HTML is fast for SEO-heavy public pages.
- Scope risk is high; rewrite would slow validation.

Consequences:

- Some UI will remain server-rendered until/if a richer SPA is justified.
- Data access functions must stay disciplined to avoid route-level SQL sprawl.

### AD-002: Introduce `Order` Without Immediately Deleting `Job`

Decision: add a generic `orders` table and keep legacy `jobs` routes as compatibility layer.

Rationale:

- `Job` is too narrow for XKLĐ, visa 18b, Japan/Korea/Taiwan/Middle East.
- `Order` is a better business term for labor/export recruitment.
- Legacy jobs can be mapped to Germany Ausbildung orders.

Consequences:

- Public marketplace uses `orders`.
- Agency job CRUD can be gradually renamed to order management.
- Migration can be non-destructive.

### AD-003: Program Taxonomy as First-Class Data

Decision: model `markets` and `programs` separately from `orders`.

Rationale:

- Candidate advice and document requirements vary by country/program.
- AI agent needs stable facts independent of specific orders.
- Landing pages can be dynamic from program content.

Consequences:

- Orders reference program and market.
- Program templates drive checklists and AI grounding.

### AD-004: Dedicated Agent Endpoint

Decision: create `/api/agent/chat` separately from current `/api/chat`.

Rationale:

- Current chatbot is generic and fallback-heavy.
- New agent needs tool-like access to orders, programs, candidate profile, and lead capture.
- Separation avoids breaking existing widget during migration.

Consequences:

- Existing `/api/chat` can remain as compatibility/fallback.
- New widget should call `/api/agent/chat` once ready.

### AD-005: RBAC Stays Role-Based First, Policy-Based Later

Decision: keep current role checks for MVP; add entity-level access using agency IDs and ownership checks.

Rationale:

- Current role model is simple and enough for MVP demo.
- Fine-grained policies can be added after workflows stabilize.

Consequences:

- All agency queries must scope by active agency ID.
- Candidate queries must scope by own candidate ID/user ID.

## 5. Module Boundaries

### Public Discovery Module

Routes:

- `/`
- `/programs`
- `/programs/:slug`
- `/orders`
- `/orders/:slug`
- `/quiz`
- `/contact`

Responsibilities:

- SEO-friendly content.
- Marketplace search/filter.
- Lead capture.
- Chatbot/agent entry points.

### Candidate Module

Routes:

- `/candidate/auth/login`
- `/candidate/dashboard`
- `/candidate/profile`
- `/candidate/applications`
- `/candidate/applications/:id`
- `/candidate/jobs` legacy redirect or alias to `/orders`

Responsibilities:

- Candidate profile.
- Apply to order.
- View application timeline.
- View checklist.

### Agency Module

Routes:

- `/agency/dashboard`
- `/agency/orders`
- `/agency/orders/new`
- `/agency/orders/:id/edit`
- `/agency/leads`
- `/agency/leads/:id`
- `/agency/cases`
- `/agency/cases/:id`

Responsibilities:

- Order publishing.
- Lead CRM.
- Lead conversion.
- Case and document workflow.

### Agent Module

Routes:

- `/api/agent/chat`
- `/api/agent/lead-summary` optional internal endpoint
- `/api/agent/match-orders` optional internal endpoint

Responsibilities:

- Ground AI answers in D1 data.
- Capture leads.
- Score and summarize conversations.
- Return safe fallback if model unavailable.

## 6. Data Architecture

### 6.1 New Tables

#### `markets`

```sql
CREATE TABLE markets (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  region TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

#### `programs`

```sql
CREATE TABLE programs (
  id TEXT PRIMARY KEY,
  market_id TEXT NOT NULL REFERENCES markets(id),
  type TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  summary TEXT,
  description TEXT,
  requirements TEXT,
  timeline TEXT,
  checklist_template_json TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

#### `orders`

```sql
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  agency_id TEXT NOT NULL REFERENCES agencies(id),
  market_id TEXT NOT NULL REFERENCES markets(id),
  program_id TEXT REFERENCES programs(id),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  country TEXT NOT NULL,
  city TEXT,
  sector TEXT NOT NULL,
  skill_level TEXT NOT NULL,
  visa_type TEXT,
  salary_min INTEGER,
  salary_max INTEGER,
  salary_currency TEXT,
  fee_min INTEGER,
  fee_max INTEGER,
  fee_currency TEXT,
  fee_disclosure_level TEXT DEFAULT 'range',
  quantity INTEGER NOT NULL DEFAULT 1,
  gender_requirement TEXT,
  age_min INTEGER,
  age_max INTEGER,
  education_requirement TEXT,
  language_requirement TEXT,
  experience_requirement TEXT,
  benefits TEXT,
  contract_term TEXT,
  deadline TEXT,
  badges_json TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  created_by TEXT NOT NULL REFERENCES users(id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

#### `conversations`

```sql
CREATE TABLE conversations (
  id TEXT PRIMARY KEY,
  lead_id TEXT REFERENCES leads(id),
  candidate_id TEXT REFERENCES candidates(id),
  channel TEXT NOT NULL,
  messages_json TEXT NOT NULL,
  ai_summary TEXT,
  intent TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

#### `document_checklist_items`

```sql
CREATE TABLE document_checklist_items (
  id TEXT PRIMARY KEY,
  application_id TEXT NOT NULL REFERENCES applications(id),
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'missing',
  note TEXT,
  due_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

### 6.2 Existing Table Extensions

#### `leads`

Add:

- `market_id`
- `program_id`
- `order_id`
- `source_metadata_json`
- `ai_intent_summary`
- `eligibility_score`
- `owner_user_id`
- `next_follow_up_at`

#### `candidates`

Add:

- `dob`
- `gender`
- `target_countries_json`
- `target_sectors_json`
- `work_experience_years`
- `skills_json`
- `certificates_json`
- `language_levels_json`
- `budget_range`
- `passport_status`
- `departure_timeline`

#### `applications`

Add/adjust:

- `order_id` nullable during migration.
- Keep `job_id` until legacy compatibility can be removed.
- `program_id`
- `market_id`
- `next_action`

## 7. Repository / Code Structure

Recommended additions:

```text
src/
  domain/
    models.ts                # extend types
    store.ts                 # in-memory fallback
    d1.ts                    # D1 repositories
    orderRepository.ts       # optional split once d1.ts grows
    agentContext.ts          # build grounded context for AI
  routes/
    orders.ts                # public marketplace + detail
    programs.ts              # public program pages
    candidate.ts             # extend candidate portal
    agency.ts                # add order + lead detail workflows
    api/
      agent.ts               # dedicated agent endpoint
      orders.ts              # optional JSON API
  helpers/
    agent.ts                 # LLM adapter + fallback
    matching.ts              # deterministic scoring
    checklist.ts             # generate checklist from program/order
    taxonomy.ts              # market/program constants fallback
migrations/
  0006_global_mobility_schema.sql
  0007_global_mobility_seed.sql
```

## 8. Agent Architecture

### 8.1 Agent Request Flow

```text
User chat message
  -> /api/agent/chat
  -> parse request: message, page/order/program context, candidate session if any
  -> load relevant programs/orders from D1
  -> detect lead signals: phone, country, sector, timeline, budget
  -> call model adapter with grounded context
  -> if model fails, deterministic fallback response
  -> optionally create/update lead and conversation
  -> return answer + leadCaptureState + recommendations
```

### 8.2 Grounding Contract

Agent context should include only concise structured facts:

- Active markets.
- Relevant programs by detected country/type.
- Top matching orders.
- Safety rules.
- Candidate profile summary if logged in.
- Current page/order context.

### 8.3 Safety Rules

- Never guarantee visa approval.
- Never guarantee salary/job availability beyond order data.
- Distinguish official requirements from agency guidance.
- Ask user to provide phone/Zalo only when high intent is detected.
- Escalate legal/complex cases to counselor.

### 8.4 Deterministic Matching

Create `scoreCandidateForOrder(candidate, order)` based on:

- Target country match.
- Sector match.
- Language fit.
- Education fit.
- Experience fit.
- Age fit if required.
- Budget/fee fit.
- Departure timeline fit.

Return score 0-100 and reasons.

## 9. Migration Strategy

### Migration Step 1

Create new tables: `markets`, `programs`, `orders`, `conversations`, `document_checklist_items`.

### Migration Step 2

Extend `leads`, `candidates`, `applications` with nullable fields.

### Migration Step 3

Seed markets/programs/orders across Germany, Japan, Korea, Taiwan, Middle East.

### Migration Step 4

Map existing published jobs into Germany Ausbildung orders.

### Migration Step 5

Update public routes to prefer `orders` and keep old `/careers` and `/candidate/jobs` as compatibility surfaces.

## 10. API Contracts

### `GET /orders`

Server-rendered page with query filters:

- `market`
- `program`
- `sector`
- `skillLevel`
- `language`
- `salaryMin`
- `status`

### `GET /orders/:slug`

Server-rendered detail page.

### `POST /api/leads`

Extend payload:

```json
{
  "name": "Nguyen Van A",
  "phone": "090...",
  "email": "a@example.com",
  "source": "chatbot",
  "marketId": "market-germany",
  "programId": "program-germany-ausbildung",
  "orderId": "order-nursing-germany-01",
  "message": "Interested in nursing Germany",
  "sourceMetadata": { "utm_campaign": "...", "page": "/orders/..." }
}
```

### `POST /api/agent/chat`

Request:

```json
{
  "message": "Tôi muốn đi Nhật ngành nhà hàng",
  "history": [],
  "context": {
    "page": "/orders",
    "orderSlug": null,
    "programSlug": null
  }
}
```

Response:

```json
{
  "success": true,
  "response": "...",
  "ai_powered": true,
  "recommendations": [
    { "orderId": "...", "title": "...", "score": 84, "reasons": ["..."] }
  ],
  "leadCaptured": false,
  "conversationId": "..."
}
```

## 11. UI Architecture

### Public UI

Use server-rendered pages first for SEO and speed. Tailwind can remain, but centralize visual tokens and reusable section helpers.

Recommended page layout patterns:

- Hero search block.
- Market/program cards.
- Filter sidebar + order grid.
- Trust and FAQ sections.
- Sticky CTA for mobile.
- Chat widget across public pages.

### Agency UI

- Dashboard metric cards.
- Order management table/cards.
- Lead list with filters and source badges.
- Lead detail drawer/page.
- Case kanban/table hybrid.

### Candidate UI

- Profile completeness card.
- Applications summary.
- Checklist and next action.
- Recommended orders.

## 12. Security and Privacy

MVP controls:

- Cookie sessions must be HTTP-only.
- All agency data access scoped by active agency ID.
- Candidate data scoped by candidate user ID.
- Lead/candidate PII never included in logs unless redacted.
- Add audit events for publish order, change lead stage, convert lead, update case.
- Chatbot must not expose other candidates/leads.

Future controls:

- Password hashing or external auth provider.
- CSRF protection for mutating forms.
- Rate limit public lead/chat endpoints.
- Consent checkbox and privacy policy.

## 13. Performance and Reliability

- Use D1 indexes on `orders(status, market_id, sector)`, `orders(slug)`, `leads(agency_id, stage)`, `applications(candidate_id)`, `document_checklist_items(application_id)`.
- Keep public pages server-rendered and cacheable where possible.
- Agent endpoint should degrade to deterministic fallback if external model/router fails.
- Seed data must support both D1 and in-memory dev store.

## 14. Implementation Sequence

1. Add domain types for Market, Program, Order, Conversation, ChecklistItem.
2. Add D1 migration and seed data.
3. Add D1/store repository functions.
4. Build `/orders` and `/orders/:slug` public routes.
5. Extend candidate profile model/UI.
6. Add candidate apply-to-order flow.
7. Add agency order management.
8. Add lead detail and conversion flow.
9. Add checklist generation.
10. Add `/api/agent/chat` with grounded context and fallback.
11. Smoke test production.

## 15. Architecture Risks

| Risk | Impact | Mitigation |
|---|---:|---|
| Scope creep from too many markets | High | Seed all markets, but implement generic program/order engine first. |
| AI hallucination | High | Ground with D1 facts, deterministic fallback, safety prompt, counselor escalation. |
| Data leakage across agencies | High | Enforce agency scoping in repositories, not only routes. |
| Schema migration complexity | Medium | Add nullable fields first; maintain legacy job compatibility. |
| UI inconsistency | Medium | Create reusable render helpers/tokens or move to component structure later. |
| D1 query sprawl | Medium | Centralize repository functions in domain layer. |

## 16. Validation Checklist

- PRD requirements mapped to modules.
- Data model supports all MVP markets/programs.
- Legacy app remains deployable.
- Routes have clear ownership.
- Agent has safe fallback.
- Candidate and agency data boundaries are explicit.
- Migration path is incremental.

## 17. Recommended Next BMAD Step

Run `bmad-create-ux-design` next to define:

- Homepage multi-market UX.
- `/orders` marketplace UX.
- Order detail UX.
- Candidate profile/application/checklist UX.
- Agency CRM/order/case UX.
- Chatbot/agent interaction UX.
