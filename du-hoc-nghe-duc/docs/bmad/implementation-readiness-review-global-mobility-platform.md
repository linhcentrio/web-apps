---
inputDocuments:
  - docs/bmad/product-brief-global-mobility-platform.md
  - docs/bmad/prd-global-mobility-platform-mvp.md
  - docs/bmad/architecture-global-mobility-platform.md
workflowType: implementation-readiness-review
project_name: du-hoc-nghe-duc / Global Career & Migration Platform
user_name: Linh
date: 2026-05-03
status: Draft v0.1
---

# BMAD Implementation Readiness Review — Global Career & Migration Platform MVP

BMAD workflow: `bmad-check-implementation-readiness`
Reviewers: PO/PM/Architect/SM perspective

## 1. Executive Verdict

**Verdict: Conditionally ready for Sprint 0 and Sprint 1 foundation work; not yet ready for full feature implementation.**

The product direction, MVP scope, role model, major modules, target architecture, and incremental migration path are defined well enough to begin technical foundation work. However, implementation should not proceed broadly across all MVP features until UX specifications and implementation stories are created.

Recommended decision:

- Start Sprint 0/Sprint 1 engineering on repo structure, migrations, repository boundaries, RBAC guardrails, and legacy-safe order data foundations.
- Pause full public marketplace, candidate portal v2, CRM conversion, checklist UX, and AI agent feature builds until UX specs and stories are completed.
- Run `bmad-create-ux-design` and `bmad-create-epics-and-stories` before assigning production feature tickets.

## 2. Readiness Scorecard

| Area | Status | Notes |
|---|---|---|
| Product brief | Ready | Clear market expansion thesis and platform positioning. |
| PRD scope | Mostly ready | MVP modules and out-of-scope items are defined; acceptance criteria need story-level detail. |
| Architecture | Mostly ready | Strong incremental architecture and data direction; repository conventions need enforcement during coding. |
| UX design | Not ready | UX artifact is explicitly pending; flows and page states are not implementation-ready. |
| Epics/stories | Not ready | No story backlog with acceptance criteria, dependencies, or test notes exists yet. |
| Data model | Mostly ready | Core entities are defined; migration sequencing and backward compatibility need ticket-level detail. |
| RBAC/security | Needs tightening | Roles are named, but entity-level access rules need explicit acceptance tests. |
| AI safety | Needs tightening | Grounding rules exist; deterministic fallback, refusal behavior, logging, and counselor escalation need tests. |
| Test strategy | Partial | Smoke/verify scripts exist, but module-level test plan and UAT scenarios are not complete. |
| Deployment readiness | Partial | Cloudflare Pages/D1 path exists; env, seed, rollback, and migration runbooks need confirmation. |

## 3. Document Coverage Assessment

### 3.1 Product And Scope

Strengths:

- MVP outcome is clear: evolve the German vocational-study site into a multi-market order marketplace, CRM, candidate portal, and AI agent platform.
- In-scope modules are comprehensive: public discovery, candidate portal, agency portal, and AI chatbot/agent.
- Out-of-scope constraints are explicit: payments, employer portal, upload/OCR, e-signature, native app, full social inbox sync, and automated legal decisioning.
- Roles and permissions are identified for candidate, counselor, document officer, agency admin, and platform admin.

Gaps before broad implementation:

- Prioritized MVP slice is not narrow enough for first production release. The PRD lists many market pages and workflows, but does not identify which flows are required for the first shippable cut.
- Success metrics and analytics events are not implementation-ready. Lead conversion, search usage, apply conversion, chatbot escalation, and counselor follow-up metrics should be defined.
- Localization/content ownership is unresolved. Multi-country pages require salary, cost, eligibility, and timeline content governance.

### 3.2 Architecture

Strengths:

- Evolutionary approach avoids a risky rewrite and preserves current Hono + Vite + TypeScript + Cloudflare Pages + D1 stack.
- The `Order` model is correctly introduced without immediately deleting legacy `Job` routes.
- Module boundaries are clear for public discovery, candidate portal, agency portal, and agent module.
- Architecture identifies critical risks: scope creep, AI hallucination, cross-agency data leakage, migration complexity, UI inconsistency, and query sprawl.

Gaps before broad implementation:

- Repository boundary conventions should be turned into enforceable code structure before new route work expands.
- Legacy `jobs` to `orders` compatibility behavior needs exact mapping rules and regression tests.
- Migration rollback/forward-only strategy should be documented before D1 schema changes are applied remotely.
- Audit requirements need story-level definitions for which events are logged and who can view them.

### 3.3 UX And Interaction Design

Current status: **not implementation-ready.**

Missing UX specifications:

- Multi-market homepage and search behavior.
- `/orders` filter, empty state, loading state, and mobile layout.
- `/orders/:slug` content hierarchy and apply/chat CTAs.
- Candidate profile v2 form sections, validation, save behavior, and application timeline.
- Agency order CRUD, lead detail, pipeline, conversion, case workflow, and checklist update flows.
- AI agent conversation model, lead capture prompts, escalation UI, and uncertainty states.

Implementation impact:

- Developers can build data foundations now, but UI-heavy work risks rework without UX artifacts.
- Story acceptance criteria should reference the UX spec once created.

### 3.4 Backlog And Stories

Current status: **not implementation-ready.**

Required story structure:

- Epic per module: Public Marketplace, Candidate Portal, Agency CRM, Case Workflow, AI Agent, Platform Foundation.
- Each story should include user role, goal, acceptance criteria, data/API impact, RBAC expectations, analytics, test notes, and dependencies.
- Stories should include explicit non-goals to prevent scope expansion.

Suggested first epics:

1. Platform data foundation: markets, programs, orders, compatibility with jobs.
2. Public order marketplace: list, filters, detail, lead/apply CTA.
3. Agency order management: create, edit, publish, close.
4. Lead CRM v2: metadata, pipeline, detail, notes, assignment.
5. Candidate applications: profile v2, apply flow, application list/detail, checklist status.
6. AI agent MVP: grounded answers, lead capture, counselor escalation, fallback behavior.

## 4. Critical Risks And Required Mitigations

| Risk | Severity | Mitigation Required Before Feature Build |
|---|---:|---|
| Cross-agency data leakage | High | Add repository-level agency scoping and RBAC acceptance tests for every agency/case/lead/order query. |
| AI hallucination or visa/legal overclaiming | High | Add safety prompt, grounded retrieval, uncertainty response, refusal rules, and escalation test cases. |
| Scope creep across too many countries/programs | High | Build generic market/program/order engine first; seed sample content, avoid bespoke country logic in Sprint 1. |
| Legacy route regression | High | Keep `/jobs` behavior or redirects tested while introducing `/orders`. |
| Incomplete UX causing rework | Medium | Complete UX spec before coding page-heavy stories. |
| D1 migration risk | Medium | Use additive migrations, seed data, local migration verification, and documented remote deploy steps. |
| Query sprawl in route handlers | Medium | Create domain/repository layer before expanding feature routes. |
| Weak auditability | Medium | Define minimum audit events for stage changes, owner assignment, conversion, publish/close, and AI lead creation. |

## 5. Sprint Readiness

### Sprint 0 — Ready To Start

Allowed work:

- Confirm repo/domain structure for market, program, order, lead, candidate, application, checklist, and agent modules.
- Create additive D1 migrations and seed data for markets/programs/orders.
- Add repository functions with agency/candidate scoping patterns.
- Define shared domain types and route guards.
- Add smoke fixtures and local migration verification.

Exit criteria:

- `npm run typecheck` passes.
- `npm run build` passes.
- Local D1 migrations apply cleanly.
- Seeded markets/programs/orders can be read through repository functions.
- No existing public/candidate/agency routes regress.

### Sprint 1 — Partially Ready

Allowed work after Sprint 0 foundation:

- Minimal `/orders` list and `/orders/:slug` detail using seeded data.
- Agency read-only order list or simple CRUD if UX and stories are approved.
- Legacy `/jobs` compatibility mapping or redirects.
- RBAC-protected repository access tests/manual smoke checks.

Blocked work until UX/stories:

- Full marketplace filter UX.
- Candidate profile v2 full form.
- Lead-to-candidate conversion flow.
- Case workflow screens.
- AI agent production behavior.

### Sprints 2–5 — Not Ready Yet

These sprints depend on completed UX specs, story backlog, acceptance criteria, and test plan.

## 6. Minimum Acceptance Gates Before Coding Broad Features

Before assigning implementation tickets beyond foundation:

- UX spec exists for each page/flow in the story.
- Story has acceptance criteria and explicit out-of-scope notes.
- Data model impact is identified.
- RBAC and ownership checks are specified.
- Empty/error/loading states are specified for user-facing screens.
- Analytics or audit events are specified where relevant.
- Test notes include at least happy path, unauthorized access, and edge/empty state.

## 7. Recommended Implementation Order

1. Domain foundation: types, migrations, seed data, repositories, route guards.
2. Public marketplace read path: `/orders`, `/orders/:slug`, lead/apply entry points.
3. Agency order management: create/edit/publish/close with audit basics.
4. Lead CRM v2: metadata, assignment, notes, stages, pipeline/detail views.
5. Candidate application path: profile v2, apply, applications, checklist status.
6. AI agent MVP: grounded Q&A, lead capture, scoring/summary, safe fallback.
7. Hardening: RBAC regression tests, smoke/UAT scripts, deployment runbook.

## 8. Readiness Checklist

| Checklist Item | Result |
|---|---|
| PRD exists and defines MVP modules | Pass |
| Architecture exists and maps modules/data/routes | Pass |
| Implementation sequence exists | Pass |
| MVP out-of-scope is explicit | Pass |
| UX spec exists | Fail |
| Epics/stories exist | Fail |
| Story-level acceptance criteria exist | Fail |
| RBAC ownership tests are defined | Partial |
| AI safety tests are defined | Partial |
| Migration and rollback plan is defined | Partial |
| UAT scenarios are defined | Partial |

## 9. Final Recommendation

Proceed with **foundation-only implementation** while completing the missing BMAD artifacts.

Immediate next actions:

1. Run `bmad-create-ux-design` for homepage, marketplace, order detail, candidate portal, agency CRM/case workflow, and AI agent.
2. Run `bmad-create-epics-and-stories` to create ticket-ready stories with acceptance criteria.
3. Convert architecture risks into explicit engineering guardrails and test cases.
4. Start Sprint 0 only after confirming migration naming, repository structure, and RBAC scoping rules.
