# Production Feature/UIUX Gap Audit

## Goal
Upgrade NgheDuc from technical MVP smoke baseline into a more usable production demo for three core flows: public conversion funnel, agency operations, and candidate tracking.

## Checklist

### Public Website
- [x] Core pages route: home, careers, journey, costs, blog, contact, signup, career quiz.
- [x] Static images and avatars load from production paths.
- [x] Home should clearly sell the funnel: assess fit -> choose path -> apply -> track case.
- [x] Career quiz should feel like a guided product feature, not just a placeholder page.
- [x] Signup/contact forms need consent/privacy copy and expectations.
- [ ] Mobile/page visual QA needs browser screenshots.

### Agency Workspace
- [x] Demo agency auth/session baseline.
- [x] Jobs CRUD and AI/fallback job generator API.
- [x] Lead CRM list/detail/stage/note API and D1 persistence parity.
- [x] Case workflow API with owner, stage, note, audit basics.
- [x] Dashboard needs production-style operations overview, not Sprint labels.
- [x] Lead CRM needs pipeline action-oriented UI.
- [x] Case workflow needs readable operations board UX.
- [x] Job generator UI needs clearer AI/manual split and review workflow.

### Candidate Portal
- [x] Demo candidate login/profile/jobs/apply/timeline baseline.
- [x] Candidate dashboard needs document checklist and next action clarity.
- [ ] Candidate jobs need better cards and apply confirmation UX.
- [x] Timeline should read as a guided roadmap, not raw smoke scaffolding.

### Production Readiness
- [x] Cloudflare Pages production deploy works.
- [x] Remote D1 migrations and seed completed.
- [x] Production smoke covers latest MVP backend flow.
- [ ] Real auth/provider decision remains open.
- [ ] AI provider health/fallback should be visible in UI/admin.
- [ ] Privacy, consent, monitoring, analytics, custom domain are still launch blockers.

## Execution Plan
1. Replace Sprint/demo wording in visible UI with product-language while keeping demo auth transparent.
2. Upgrade public home and career quiz page with funnel, proof, CTA, and feature cards. Completed in this batch.
3. Upgrade agency dashboard/cases/leads basic presentation to operations-oriented UX. Agency dashboard first pass completed; deeper lead/case board still pending.
4. Upgrade candidate dashboard with documents, roadmap, and next-action cards. Candidate dashboard first pass completed.
5. Run `npm run verify`, deploy, run production smoke and HTTP/page checks. Completed for this batch: latest deploy `https://ab6c9432.du-hoc-nghe-duc.pages.dev`, canonical smoke passed, browser-like GET checks passed with browser user-agent.
