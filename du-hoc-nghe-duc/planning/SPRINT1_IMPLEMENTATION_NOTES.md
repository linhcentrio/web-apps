# Sprint 1 Implementation Notes

## What changed
- Modular foundation added under `src/domain`, `src/auth`, and new agency/admin routes.
- Introduced a demo auth/session baseline using signed-in user switching via cookie/query scaffold.
- Added agency workspace shell and jobs CRUD foundation (list/detail/create/edit) for the agency side.
- Added migration baseline SQL for users/agencies/agency_members/jobs.

## Current implementation strategy
- Keep current single-repo Hono/Vite setup.
- Avoid deep infra decisions until Sprint 2.
- Use in-memory/sample domain store now, with migration/schema prepared for D1 later.

## Deferred
- Real password/OAuth provider integration.
- Persistent DB repository wiring.
- Candidate portal, leads CRM expansion, AI job generation.
