---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments:
  - docs/bmad/product-brief-global-mobility-platform.md
  - docs/bmad/prd-global-mobility-platform-mvp.md
  - docs/bmad/architecture-global-mobility-platform.md
workflowType: ux-design
project_name: du-hoc-nghe-duc / Global Career & Migration Platform
user_name: Linh
date: 2026-05-03
---

# UX Design Specification — Global Career & Migration Platform

BMAD workflow: `bmad-create-ux-design`
Status: Draft v0.1

## 1. UX Vision

Create a trust-first, action-oriented platform that helps Vietnamese candidates and families understand overseas career routes, compare real opportunities, apply with confidence, and track progress transparently. The experience should feel like a guided mobility cockpit rather than a brochure website.

The UX must balance three product modes:

- Public education and lead generation.
- Marketplace discovery for programs and overseas orders.
- Operational portals for candidates, counselors, document officers, and agency admins.

## 2. Design Principles

### 2.1 Trust Before Conversion

Users are making high-risk financial and life decisions. Every CTA should be supported by proof, process clarity, cost transparency where possible, and human support options.

UX implications:

- Show verification badges, order status, deadlines, and source confidence.
- Explain requirements, fees, salary, risks, and timelines in plain Vietnamese.
- Keep hotline/Zalo/counselor access visible without overwhelming the page.

### 2.2 Guided Choice, Not Endless Browsing

Candidates often do not know which country or pathway fits. Discovery must combine filters, quiz guidance, AI suggestions, and counselor handoff.

UX implications:

- Use hero search and guided pathway cards on public pages.
- Offer "Compare routes" and "Check my fit" near complex decision points.
- Surface eligibility gaps as next steps, not rejection messages.

### 2.3 Marketplace Clarity

Orders must be scannable and comparable across country, salary, fee, requirement, language, and deadline.

UX implications:

- Use consistent order card fields.
- Keep filters persistent on desktop and collapsible on mobile.
- Prioritize salary, destination, skill level, language, cost/fee, and deadline.

### 2.4 Operational Speed

Agency users need high-density interfaces that reduce repeated data entry and reveal next actions quickly.

UX implications:

- Dashboards should emphasize queues, SLA/stalled cases, lead intent, and next action.
- Lead, candidate, application, and case views should reuse one timeline pattern.
- AI summaries should be concise, cited by source where possible, and editable.

### 2.5 Mobile-First Candidate Experience

Most candidates and families will discover via phone, Zalo, Facebook, or ads.

UX implications:

- Design all public, quiz, application, and portal flows for mobile first.
- Use short sections, sticky CTAs, and bottom-sheet filters.
- Avoid multi-column dependence for key content.

## 3. Primary Personas and UX Needs

| Persona | Main Need | UX Priority |
|---|---|---|
| Candidate | Find realistic overseas route and apply | Guided discovery, eligibility clarity, transparent progress |
| Parent / Family Sponsor | Validate trust, cost, timeline, risk | Proof, counselor access, cost/process detail |
| Counselor | Prioritize and convert leads | Lead source, AI summary, fit score, next action |
| Document Officer | Move cases through checklist | Case stage, missing documents, expiry alerts |
| Agency Admin | Manage orders, teams, reporting | Order publishing, pipeline visibility, role access |
| Platform Admin | Control taxonomy and agencies | Consistent data, compliance, audit readiness |

## 4. Information Architecture

### 4.1 Public Site

```text
/
/programs
/programs/:slug
/orders
/orders/:slug
/quiz
/blog or /resources
/contact
```

Primary navigation:

- Opportunities
- Countries
- Programs
- Cost & Process
- Success Stories
- AI Consultant
- Login

Candidate-facing primary CTAs:

- Search orders
- Check my fit
- Chat with AI
- Leave phone/Zalo
- Apply now

### 4.2 Candidate Portal

```text
/candidate
/candidate/profile
/candidate/applications
/candidate/applications/:id
/candidate/documents
/candidate/timeline
/candidate/messages or /candidate/support
```

Primary navigation:

- Overview
- My Profile
- Applications
- Documents
- Timeline
- Support

### 4.3 Agency Portal

```text
/agency
/agency/orders
/agency/orders/new
/agency/leads
/agency/leads/:id
/agency/candidates
/agency/candidates/:id
/agency/cases
/agency/cases/:id
/agency/reports
/agency/settings
```

Primary navigation:

- Dashboard
- Orders
- Leads
- Candidates
- Cases
- Reports
- Settings

## 5. Key User Flows

### 5.1 Candidate Finds and Applies to an Order

```text
Homepage or ad landing
  -> Search / select country or sector
  -> Orders listing
  -> Filter and compare orders
  -> Order detail
  -> Check eligibility or chat with AI
  -> Apply / leave phone-Zalo
  -> Create lightweight profile
  -> Application confirmation
  -> Candidate portal timeline
```

UX requirements:

- Search must support country, sector, program type, and skill level.
- Order cards must show salary, destination, quantity, language requirement, fee visibility, deadline, and verification state.
- Order detail must include contextual AI Q&A seeded with order data.
- Application should allow low-friction lead capture first, then progressive profile completion.

### 5.2 Candidate Uses Guided Quiz

```text
Homepage CTA
  -> Quiz intro
  -> Personal basics
  -> Education / work / language / budget
  -> Country and sector preferences
  -> Result: recommended routes + eligibility gaps
  -> Save result / chat / apply / counselor callback
```

UX requirements:

- Use 5-8 short steps, one decision topic per screen on mobile.
- Show progress and allow back navigation.
- Results must rank recommended programs by fit and explain why.
- Every gap should include a next action, e.g. "Study A1 German" or "Prepare work certificate".

### 5.3 Lead to Counselor Workflow

```text
Lead arrives from form / quiz / chatbot / social
  -> Agency lead inbox
  -> AI summary and intent score
  -> Counselor assignment
  -> Call/Zalo outcome logged
  -> Convert to candidate/application/case
```

UX requirements:

- Lead inbox must support filters by source, country interest, urgency, status, and assigned counselor.
- Lead detail must show contact info, source journey, chat/quiz summary, recommended programs, and next task.
- Conversion must reuse captured data and avoid duplicate entry.

### 5.4 Document Case Workflow

```text
Application accepted
  -> Case created
  -> Program checklist applied
  -> Candidate uploads/submits document info
  -> Officer reviews and updates status
  -> Stage timeline updates candidate portal
```

UX requirements:

- Checklist status options: not started, requested, submitted, needs correction, approved, expired.
- Officers need bulk visibility for overdue and blocked cases.
- Candidate sees only clear next actions and progress, not internal CRM complexity.

### 5.5 Agency Order Publishing

```text
Agency dashboard
  -> New order
  -> Select market and program template
  -> Fill core order fields
  -> Add requirements, costs, benefits, timeline
  -> AI draft polish / completeness check
  -> Preview public card/detail
  -> Publish or schedule
```

UX requirements:

- Publishing flow must enforce required fields for marketplace comparability.
- Preview must show desktop and mobile card/detail states.
- AI assistance must be review-only; humans approve final content.

## 6. Page-Level UX Specifications

### 6.1 Homepage

Purpose: orient users, establish trust, and route them to search, quiz, AI chat, or counselor contact.

Required sections:

1. Hero search with country, sector, program type, and skill level.
2. Market cards for Germany, Japan, South Korea, Taiwan, and Middle East.
3. Route cards for study-work, labor export, skilled worker, Visa 18b, and settlement.
4. Featured verified orders.
5. "Find your route" quiz CTA.
6. Trust block with process, counselors, verified orders, transparent timeline.
7. Cost/process explainer.
8. Testimonials or candidate stories.
9. FAQ and final contact CTA.

Desktop layout:

- Hero uses two-column composition: search/CTA on left, trust metrics and route preview on right.
- Featured orders use a 3-card row with consistent marketplace fields.

Mobile layout:

- Hero search stacks into compact form controls.
- CTA bar may stick to bottom with `Search`, `Quiz`, and `Chat` actions.

### 6.2 Program Landing Page

Purpose: explain one country/program pathway and convert qualified interest.

Required modules:

- Program hero: country, route type, who it fits, primary CTA.
- Eligibility snapshot.
- Salary/benefits range.
- Fee/cost range if publishable; otherwise show consultation note.
- Step-by-step timeline.
- Document checklist summary.
- Related verified orders.
- Candidate stories or proof.
- FAQ.
- Lead form and AI chat prompt scoped to the program.

Content rules:

- Avoid vague promises of guaranteed visa/job outcomes.
- State assumptions for salary, fees, and processing time.
- Keep risk and requirement language visible.

### 6.3 Order Marketplace `/orders`

Purpose: let users discover, filter, and compare active opportunities.

Desktop structure:

- Left filter rail.
- Main result list/grid.
- Sort control and active filter chips.
- Optional compare drawer for selected orders.

Mobile structure:

- Search bar and sort at top.
- Filter bottom sheet.
- Single-column order cards.
- Sticky `Chat / Apply` action from order detail, not listing cards.

Filter groups:

- Country / market.
- Program / visa type.
- Sector / category.
- Skill level.
- Language requirement.
- Salary range.
- Fee range.
- Deadline / status.

Order card fields:

- Title.
- Country/city.
- Salary.
- Contract term.
- Quantity.
- Requirements summary.
- Badges: verified, urgent, no-language, high-salary, settlement-path.
- CTA: detail, apply, chat.

Empty states:

- No results: suggest relaxing filters, taking quiz, or leaving contact for counselor matching.
- Loading: use skeleton cards matching final layout.

### 6.4 Order Detail `/orders/:slug`

Purpose: provide enough information to apply or ask a contextual question.

Required sections:

- Hero summary: title, country/city, salary, quantity, deadline, status badges.
- Fit panel: requirements, language, age/education/work experience if applicable.
- Benefits and cost information.
- Process timeline.
- Required documents.
- Employer/partner or agency verification note where available.
- Similar orders.
- Contextual AI Q&A.
- Apply form or login CTA.

Sticky actions:

- Desktop: right-side application panel.
- Mobile: bottom sticky bar with `Apply`, `Chat`, `Call/Zalo`.

### 6.5 Candidate Portal Dashboard

Purpose: show candidate next actions and progress in one screen.

Required widgets:

- Profile completion.
- Active application/case status.
- Next required action.
- Document checklist progress.
- Timeline updates.
- Counselor/contact support.
- Recommended orders/programs based on profile.

Tone:

- Use supportive, concrete guidance.
- Avoid exposing internal statuses that create anxiety without explanation.

### 6.6 Agency Dashboard

Purpose: help teams manage workload and conversion.

Required widgets:

- New leads today/this week.
- Lead response SLA and overdue follow-ups.
- Applications by stage.
- Cases blocked by missing documents.
- Orders expiring or low inventory.
- Counselor performance snapshot.

Interaction rules:

- Every metric should click into the filtered list it represents.
- Dashboards must prioritize queues and next actions over vanity charts.

### 6.7 Lead Detail

Purpose: let a counselor understand and act on a lead quickly.

Required modules:

- Contact and consent/source details.
- Lead source journey: form, quiz, chatbot, campaign.
- AI-generated summary with confidence and editable notes.
- Interest: country, program, sector, salary, budget, timeline.
- Fit score and recommended programs/orders.
- Activity timeline.
- Next task and outcome logging.
- Convert to candidate/application action.

### 6.8 Case Detail

Purpose: coordinate document and application processing.

Required modules:

- Candidate/application summary.
- Current stage and stage history.
- Program checklist.
- Document item status and expiry dates.
- Internal notes.
- Candidate-visible updates.
- Audit trail for status changes.

## 7. Components and Patterns

### 7.1 Global Components

- Header with primary navigation, login, and hotline/Zalo CTA.
- Footer with markets, programs, legal/contact, office info, and social channels.
- Floating AI consultant widget on public pages.
- Toast notifications for form submission and saved actions.
- Modal or drawer for quick lead capture.

### 7.2 Marketplace Components

- Search bar with query + structured selectors.
- Filter rail / bottom-sheet filters.
- Active filter chips.
- Order card.
- Program card.
- Badge system.
- Compare tray.
- Similar orders carousel/list.

### 7.3 Portal Components

- Timeline.
- Checklist.
- Status pill.
- Profile completion meter.
- Empty state card.
- Data table with saved filters.
- Assignment selector.
- Activity log.

### 7.4 AI Components

- Floating chat entry.
- Contextual Q&A block on program/order pages.
- AI summary card in lead detail.
- AI content completeness checker in order publishing.

AI UX guardrails:

- Make it clear when advice is AI-assisted.
- Provide counselor escalation for visa, legal, and fee-sensitive questions.
- Do not present uncertain data as final.
- Preserve conversation context when converting chat to lead.

## 8. Visual Design Direction

### 8.1 Brand Feel

Direction: confident, practical, and aspirational. The UI should feel like an international career operations platform, not a generic education landing page.

Recommended visual language:

- Structured cards with strong information hierarchy.
- Warm professional palette inspired by passport stamps, airport boards, and document folders.
- Subtle map/grid motifs, route lines, and country markers.
- Human photography should be authentic and work/study oriented, not stock luxury travel.

### 8.2 Color Tokens

```css
:root {
  --color-ink: #172126;
  --color-muted: #66757f;
  --color-paper: #fbf7ef;
  --color-surface: #ffffff;
  --color-border: #e5dccd;
  --color-route-blue: #155e75;
  --color-stamp-red: #b23a2f;
  --color-visa-gold: #c68b2c;
  --color-forest: #2f6b4f;
  --color-sky: #dceff3;
  --color-warning: #b86b00;
  --color-success: #247a4d;
  --color-danger: #b42318;
}
```

Usage:

- `route-blue` for primary actions and navigation.
- `stamp-red` for urgency/deadline accents.
- `visa-gold` for verified/trust highlights.
- `paper` for warm public-page backgrounds.
- `surface` for cards, forms, and portal panels.

### 8.3 Typography

Recommended pairing:

- Display/headings: `Fraunces` or `Newsreader` for trust and editorial warmth.
- UI/body: `Be Vietnam Pro` for Vietnamese readability.
- Data/table numerals: use tabular numeric settings where supported.

Fallback:

```css
font-family: "Be Vietnam Pro", "Segoe UI", sans-serif;
```

### 8.4 Spacing and Layout

- Public pages: generous spacing, 12-column desktop grid, compact mobile cards.
- Portals: denser 12-column dashboard grid with table/list detail pages.
- Use max content width around 1180-1240px for public pages.
- Keep form widths readable; avoid full-width long text inputs on desktop.

### 8.5 Motion

Use restrained, meaningful motion:

- Homepage market cards reveal in a short stagger on first load.
- Filter changes animate result count and card replacement subtly.
- Timeline/checklist changes use a small progress transition.
- Avoid excessive chat widget bouncing or attention hijacking.

## 9. Content and Microcopy Guidelines

### 9.1 Voice

- Clear, honest, and supportive.
- Use Vietnamese-first language for candidates and families.
- Avoid legal certainty or guaranteed outcome claims.
- Explain tradeoffs plainly.

### 9.2 CTA Examples

- `Tìm đơn phù hợp`
- `Kiểm tra độ phù hợp`
- `Hỏi AI tư vấn`
- `Nhận tư vấn qua Zalo`
- `Ứng tuyển đơn này`
- `Xem lộ trình hồ sơ`

### 9.3 Status Copy Examples

- `Cần bổ sung hồ sơ`
- `Đang chờ tư vấn viên xác nhận`
- `Đã nhận hồ sơ`
- `Cần sửa thông tin`
- `Sắp hết hạn nộp`

### 9.4 Error and Empty States

- Forms: explain what went wrong and how to fix it.
- No orders: offer quiz, counselor matching, or broader filters.
- Portal no application: suggest saved orders and recommended programs.
- AI unavailable: offer hotline/Zalo fallback and preserve typed question if possible.

## 10. Accessibility and Usability Requirements

- Meet WCAG 2.1 AA contrast for text and interactive elements.
- All filters, forms, chat, tabs, and drawers must be keyboard accessible.
- Form inputs require visible labels, not placeholder-only labels.
- Use clear focus states.
- Provide alt text for meaningful images.
- Do not rely on color alone for status; pair with labels/icons.
- Support Vietnamese diacritics and long translated labels without layout breakage.

## 11. Responsive Requirements

### Mobile

- Single-column content hierarchy.
- Sticky bottom CTA on high-intent pages.
- Filter bottom sheet for marketplace.
- Short step-by-step quiz screens.
- Candidate dashboard emphasizes next action first.

### Tablet

- Two-column cards where space permits.
- Keep portal tables as responsive lists or horizontally scrollable with sticky first column.

### Desktop

- Multi-column marketplace with filter rail.
- Right-side sticky application panel on detail pages.
- Dashboard grids with queue cards and tables.

## 12. Data Display Rules

### 12.1 Order Data

Always show:

- Country/city.
- Program/visa type.
- Sector.
- Salary or salary range.
- Requirement summary.
- Deadline or active status.
- Verification state.

Show when available:

- Fee/cost estimate.
- Contract duration.
- Employer/partner name.
- Number of positions.
- Settlement path.

If data is unknown:

- Use `Liên hệ để xác nhận` rather than leaving blank.
- Do not fabricate ranges.

### 12.2 Candidate Progress

Use candidate-friendly labels mapped from internal case states. Internal notes, risk flags, and audit data should remain agency-only unless intentionally published as a candidate update.

### 12.3 AI Data

AI outputs should distinguish between:

- Platform facts from orders/programs.
- Candidate profile analysis.
- General guidance.
- Counselor-required confirmation.

## 13. MVP Wireframe Descriptions

### 13.1 Homepage Wireframe

```text
[Header: logo | Opportunities | Countries | Programs | Cost & Process | Stories | Login | Hotline]
[Hero: headline + search controls + CTAs] [Trust card + route preview]
[Market cards: Germany | Japan | Korea | Taiwan | Middle East]
[Featured verified orders]
[Quiz CTA band]
[How the process works timeline]
[Cost and document transparency block]
[Candidate stories]
[FAQ]
[Footer]
```

### 13.2 Orders Listing Wireframe

```text
[Header]
[Page title + search]
[Active filters]
[Filter rail] [Sort + result count]
              [Order card]
              [Order card]
              [Order card]
[Pagination / load more]
[Footer]
```

### 13.3 Order Detail Wireframe

```text
[Header]
[Breadcrumb]
[Order hero summary] [Sticky apply panel]
[Requirements]
[Benefits and costs]
[Timeline]
[Documents]
[AI Q&A]
[Similar orders]
[Footer]
```

### 13.4 Candidate Dashboard Wireframe

```text
[Portal shell]
[Welcome + next action]
[Profile completion] [Active application]
[Checklist progress] [Timeline updates]
[Recommended orders]
[Counselor support]
```

### 13.5 Agency Lead Detail Wireframe

```text
[Agency shell]
[Lead header: name, phone, status, owner, next action]
[Contact/source] [AI summary]
[Interest and fit] [Recommended orders/programs]
[Activity timeline]
[Notes and outcome form]
[Convert action]
```

## 14. Analytics and UX Measurement

Track MVP events:

- Homepage search submitted.
- Market/program card clicked.
- Quiz started/completed.
- AI chat opened/question submitted/lead captured.
- Orders filtered/searched.
- Order detail viewed.
- Apply clicked/submitted.
- Candidate profile completed.
- Document checklist item submitted.
- Lead assigned/converted.
- Case stage changed.

Core UX metrics:

- Visitor to lead conversion rate.
- Quiz completion rate.
- Order detail to application rate.
- Lead first-response time.
- Candidate profile completion rate.
- Document checklist completion time.
- Case stalled rate.

## 15. Implementation Notes for Current Stack

Given the Hono + server-rendered HTML + Tailwind CDN baseline:

- Prioritize reusable server-rendered components for cards, badges, forms, timelines, and dashboard shells.
- Keep client JavaScript focused on filters, chat, quiz progress, drawers, and form enhancement.
- Use progressive enhancement so core forms still submit without JavaScript where practical.
- Reuse current routes during transition, but introduce public `/orders` as the main marketplace route.
- Keep legacy `/jobs` routes compatible until `Order` fully replaces `Job` in the UI.

## 16. UX Acceptance Criteria

MVP UX is ready when:

- A candidate can find a relevant order from the homepage within 3 interactions.
- A candidate can understand eligibility, salary, cost/fee status, documents, and timeline from an order detail page.
- A candidate can submit interest/application from mobile without creating a full profile first.
- A candidate can view application progress and next document actions in the portal.
- A counselor can open a lead and understand source, intent, recommended route, and next action within 30 seconds.
- A document officer can identify blocked/overdue cases without opening every case.
- An agency admin can publish a comparable order using required marketplace fields.
- AI guidance always provides counselor fallback for uncertain or high-risk advice.

## 17. Open Design Questions

- Should the public brand remain Germany-centered during transition, or immediately reposition as multi-country?
- Should fees be displayed as exact ranges, ranges with disclaimers, or counselor-only information per market?
- Should candidates be required to log in before applying, or should applications start as leads and become accounts later?
- Which channels should be first-class in UX: phone, Zalo, Facebook Messenger, email, or all?
- Should order comparison be included in MVP or deferred until after listing/detail usage is validated?

## 18. Next BMAD Steps

1. `bmad-create-epics-and-stories` — convert PRD + UX + architecture into buildable epics/stories.
2. `bmad-check-implementation-readiness` — validate scope, dependencies, and acceptance criteria before coding.
3. Create low-fidelity wireframes for homepage, `/orders`, `/orders/:slug`, candidate dashboard, lead detail, and case detail.
