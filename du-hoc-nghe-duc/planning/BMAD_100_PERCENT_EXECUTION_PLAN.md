# BMAD 100% Execution Plan

## Principle
Stop treating the project as random small patches. From this point, every implementation must map to a numbered BMAD phase, have a Definition of Done, and update progress against the product plan.

## Current Baseline
- Deployed on Cloudflare Pages with D1.
- Core marketplace/jobs, lead CRM, chatbot capture, candidate portal, document checklist, case detail, reminders, conversation transcript, and upload abstraction exist.
- Current estimate: MVP 76-78%; full roadmap 42-45%.

## P0 - Stabilize The Product Baseline
Goal: make the existing MVP reliable enough to extend without regressions.

Tasks:
1. Update gap audit checkboxes to reflect implemented UI/CRM/candidate/document/reminder work.
2. Add formal test script so `npm test` is no longer missing.
3. Extend smoke coverage for candidate document upload and reminder UI/API.
4. Add config documentation for D1, optional R2, AI provider fallback, and secrets handling.
5. Remove visible Sprint/demo wording from production-facing UI where it confuses users.

Definition of Done:
- `npm run verify` passes.
- `npm test` exists and passes.
- Production smoke covers job, lead, agent conversation, candidate application, document upload, reminder, and case workflow.
- Deploy passes.

## P1 - Production Auth And RBAC
Goal: replace demo-login behavior with a production-ready auth boundary.

Tasks:
1. Define auth provider decision in docs: passwordless/magic-link or Cloudflare Access first.
2. Add invite model for agency users.
3. Add role-gated API middleware for agency/candidate APIs instead of relying on `asUser` defaults.
4. Add email verification/invite acceptance scaffold.
5. Add audit events for login/logout/invite/role changes.

Definition of Done:
- Demo fallback stays only behind explicit development flag.
- APIs reject unauthenticated production calls.
- Role redirects and permissions are covered by tests/smoke.

## P2 - Candidate Operations Complete
Goal: candidate can operate their full journey without staff manually patching data.

Tasks:
1. Real document upload path via R2 binding and signed/private reads.
2. Candidate application timeline per case, not only first application.
3. Candidate next-actions based on missing docs/stage/reminders.
4. Candidate notification preferences.
5. Candidate messaging surface for stage questions.

Definition of Done:
- Candidate dashboard shows correct current case, missing docs, and next actions.
- Documents are persisted in R2 when binding exists, fallback only for dev.
- Agency review immediately updates candidate view.

## P3 - Agency CRM And Case Workflow Complete
Goal: agency can run daily operations from workspace.

Tasks:
1. Lead owner assignment and SLA due date.
2. Case owner assignment UI backed by D1 in all agency pages.
3. Reminder complete/cancel actions.
4. Lead-to-candidate/application conversion flow.
5. Training status mapping and language class baseline.
6. Reports: lead funnel, case stage aging, overdue docs.

Definition of Done:
- Counselor can process lead -> case -> documents -> reminder without using API directly.
- Dashboard shows operational exceptions and overdue items.

## P4 - AI Content And Social Automation
Goal: implement content/social phase from plan docs.

Tasks:
1. Content item model and D1 migration.
2. Blog draft generator from job/country/FAQ.
3. Social post draft generator.
4. Approval queue UI.
5. Publish connector placeholders with clear manual export first.
6. Track source campaign back to leads.

Definition of Done:
- Agency/admin can generate, edit, approve, and queue content.
- Lead source can reference content campaign.

## P5 - Reporting, Monitoring, Compliance
Goal: production operational hardening.

Tasks:
1. Audit log viewer/export.
2. Analytics dashboard.
3. Error/AI provider health page.
4. Privacy/consent pages and retention policy.
5. Custom domain checklist.
6. Backup/restore and migration runbook.

Definition of Done:
- Admin can inspect funnel, audit, health, and operational risk.
- Launch blockers are documented and either implemented or explicitly external.

## Execution Rhythm
Each run must:
1. Pick the first incomplete phase/task in this file.
2. Implement complete vertical slice, not isolated UI only.
3. Update this file's status and the gap audit.
4. Run verify/test/build/deploy/smoke.
5. Report in fixed format: Phase, tasks completed, files changed, DoD result, progress, next task.

## Status
- P0: in progress. Done: master plan created, gap audit updated, `npm test` added, `test:smoke` added, smoke now covers document upload. Next: config/runbook documentation and removing remaining demo/Sprint wording.
- P1: pending.
- P2: partially done.
- P3: partially done.
- P4: pending.
- P5: pending.
