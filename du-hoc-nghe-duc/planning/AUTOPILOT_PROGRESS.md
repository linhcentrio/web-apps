# Autopilot Progress

## Current control mode
- Cron/autopilot luong ngoai da dung han theo yeu cau user.
- Hermes agent dang chay truc tiep trong canonical project: `/home/ubuntu/.openclaw/workspace/projects/du-hoc-nghe-duc`.

## Completed
- Sprint 1 baseline: foundation/auth/agency/jobs/migration baseline da co san tu truoc.
- Sprint 2 MVP: AI job draft generator co fallback deterministic khi thieu `OPENAI_API_KEY`; agency API co endpoint generate/create job.
- Sprint 3 MVP: candidate portal/apply/timeline baseline da co; them API candidate applications de smoke duoc luong ung vien apply.
- Sprint 4 MVP: agency CRM/case APIs cho list cases, update workflow, case notes; D1 adapter cho applications by agency, case notes, audit events, owner/note/stage update.
- Sprint 4 persistence: them migration `migrations/0002_case_workflow_audit.sql` cho `owner_user_id`, application note, `case_notes`, `audit_events`, va indexes.
- Sprint 5 smoke: `scripts/smoke-mvp.mjs` da cover generate job -> create job -> create lead -> qualify lead -> lead detail notes -> candidate apply -> agency case update + notes.
- Sprint 5 persistence parity: them D1 adapter va migration `migrations/0003_lead_notes.sql` cho lead notes; lead detail D1 khong con tra notes rong.
- Deploy/tunnel round 2026-05-02: fix `wrangler.jsonc` D1 binding `DB`, apply local D1 migrations + seed, verify D1-backed smoke, expose app qua Cloudflare quick tunnel.
- Cloudflare token round 2026-05-02: lay `CLOUDFLARE_API_TOKEN` tu `/home/ubuntu/.openclaw/workspace/.env.secrets` (khong in token), verify `wrangler whoami`, tao remote D1 `du-hoc-nghe-duc-db`, apply remote migrations, seed remote, deploy Cloudflare Pages production.

## Verification
- `npm run verify` PASS: `tsc --noEmit` va `vite build`.
- `npm run db:migrate:local` PASS: applied `0001`, `0002`, `0003` to local D1.
- `npm run db:seed:local` PASS.
- `SMOKE_BASE_URL=http://127.0.0.1:3000 npm run smoke:mvp` PASS tren local `npm run dev:d1`.
- `SMOKE_BASE_URL=https://friendship-took-partially-shipments.trycloudflare.com npm run smoke:mvp` PASS qua public Cloudflare quick tunnel.
- Public tunnel health PASS: `https://friendship-took-partially-shipments.trycloudflare.com/api/health` tra HTTP 200.
- Remote Cloudflare D1 migrations PASS with database id `67b5780f-399e-404a-ae55-60b3e3b58061`.
- Remote D1 seed PASS: 6 queries, 36 rows written.
- Cloudflare Pages deploy PASS: deployment URL `https://6c2b8d1f.du-hoc-nghe-duc.pages.dev`, alias `https://master.du-hoc-nghe-duc.pages.dev`.
- 2026-05-03 recheck: canonical Pages health URLs now return HTTP 200 (`du-hoc-nghe-duc.pages.dev`, `master.du-hoc-nghe-duc.pages.dev`, latest deploy URL).
- 2026-05-03 image asset round: OpenClaw subagent image backend was unavailable (`FAL_KEY` missing), so installed a complete procedural fallback image pack for all referenced website image paths plus testimonial avatars.
- 2026-05-03 production deploy/E2E round: deployed latest local source to canonical Pages, hardened AI job generator fallback when provider secrets exist but provider fails, added `/career-quiz` page shell, excluded `/avatars/*` from Functions routing, and production smoke/E2E passed on `https://du-hoc-nghe-duc.pages.dev`.
- 2026-05-03 Agent Conversation CRM verification slice: Agent conversation storage/UI/API was already implemented with `migrations/0009_agent_conversations.sql`; extended `scripts/smoke-mvp.mjs` to assert `/api/agent/chat` creates a lead conversation and agency lead detail returns transcript history.
- 2026-05-03 Reminders/notifications slice: added D1-backed case reminders table, agency reminders create/list API, in-memory fallback, and MVP smoke assertions; applied local/remote migration `0010_case_reminders.sql` and deployed to Pages alias.

## Files touched in latest direct Hermes round
- `migrations/0010_case_reminders.sql`
- `src/domain/models.ts`
- `src/domain/d1.ts`
- `src/domain/store.ts`
- `src/routes/api/agency.ts`
- `scripts/smoke-mvp.mjs`
- `planning/AUTOPILOT_PROGRESS.md`

## Sprint status
- Sprint 1: DONE.
- Sprint 2: DONE for MVP.
- Sprint 3: DONE for MVP.
- Sprint 4: DONE for MVP.
- Sprint 5: COMPLETE for MVP hardening/UAT smoke baseline.

## Running public tunnel
- Local origin: `npm run dev:d1` on `127.0.0.1:3000`.
- Cloudflare quick tunnel session is running in Hermes process `proc_daaabeb7d0ec`.
- Public URL: `https://friendship-took-partially-shipments.trycloudflare.com`.

## Cloudflare production
- Pages project: `du-hoc-nghe-duc`.
- Latest deploy URL: `https://b5bfa57c.du-hoc-nghe-duc.pages.dev`.
- Alias URL: `https://master.du-hoc-nghe-duc.pages.dev`.
- Canonical URL expected: `https://du-hoc-nghe-duc.pages.dev`.
- Remote D1: `du-hoc-nghe-duc-db` / `67b5780f-399e-404a-ae55-60b3e3b58061`.

## Remaining risks / next work
- Pages health endpoints are public now; still need run full MVP smoke against canonical Pages URL before calling production fully signed off.
- Quick tunnel la temporary/no uptime guarantee; production should rely on Cloudflare Pages canonical/custom domain, not the quick tunnel.
- Need confirm production secrets for AI (`OPENAI_API_KEY`, `OPENAI_BASE_URL`) and D1 binding are configured on the Pages project environment.
- UI/UX hardening sau MVP van co the lam them cho agency case board va candidate application status neu muon production polish.
- Before public launch: add real auth/password/session hardening, privacy/contact copy, monitoring/log review, and domain/DNS decision.
