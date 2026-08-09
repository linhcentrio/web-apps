# /autopilot Coding Execution Brief — Sprint 1 (Codex 5.3)

## Model preference
- Preferred coding model: **Codex gpt-5.3-codex**
- Use Codex 5.3 as the primary coding worker for `/autopilot` implementation if runtime supports it.

## Objective
Implement **Sprint 1** of the Du Học Nghề Đức MVP in the existing repo, focusing on the first usable foundation for:
1. auth baseline
2. agency workspace foundation
3. jobs CRUD foundation
4. basic dashboard shell

This sprint does **not** need AI generation or chatbot lead capture yet unless required as stubs for architecture.

---

## Source of truth
Use these planning docs as canonical references:
- `planning/MVP_SCOPE.md`
- `planning/DATA_MODEL_AND_RBAC.md`
- `planning/ARCHITECTURE_AND_REPO_STRUCTURE.md`
- `planning/SPRINT_IMPLEMENTATION_PLAN.md`

---

## Sprint 1 scope (locked)
### In scope
1. **Repo structure normalization**
   - organize code into clear app/domain boundaries
   - keep existing working code safe
2. **Auth baseline**
   - user model and auth scaffolding
   - role-aware session handling baseline
3. **Agency workspace foundation**
   - agency entity
   - agency membership baseline
4. **Jobs CRUD foundation**
   - create/list/view/update jobs
   - no advanced AI generation yet
5. **Dashboard shell**
   - minimal shell for agency/admin views
   - placeholders acceptable if wired cleanly

### Out of scope for Sprint 1
- AI job generation production flow
- chatbot lead capture
- candidate portal timeline
- CRM case workflow
- blog/social automation

---

## Expected deliverables
1. normalized repo structure
2. core models/types for users/agencies/jobs
3. migration/schema baseline (if DB layer exists)
4. auth flow scaffold or stub integrated cleanly
5. agency/job API routes or service layer
6. minimal UI pages/views for:
   - login/auth entry
   - agency dashboard shell
   - job list
   - job create/edit form
7. implementation notes / updated docs if structure changes materially

---

## Execution plan
### Step 1 — Inspect current repo and choose minimal safe structure
- detect current framework/runtime
- avoid breaking existing working site unless necessary
- prefer incremental restructuring over rewrite

### Step 2 — Establish domain foundation
- users
- agencies
- agency_members
- jobs
- shared types

### Step 3 — Implement auth + access baseline
- basic login/session scaffold
- role-aware guards or middleware skeleton

### Step 4 — Implement jobs foundation
- create/list/view/update jobs
- service/API layer + basic UI wiring

### Step 5 — Build dashboard shell
- navigation
- summary placeholders
- entry points to jobs management

### Step 6 — Verify and checkpoint
- run build/test if available
- verify pages/routes/API do not regress
- record what remains for Sprint 2

---

## Constraints
- keep changes incremental and reviewable
- do not invent deep infrastructure if current repo can support lighter MVP path
- prefer working vertical slice over big unfinished architecture rewrite
- if auth/db choice is still unresolved, scaffold interfaces and adapters cleanly so Sprint 2 can continue

---

## Acceptance criteria for Sprint 1
Sprint 1 is considered done when:
1. repo has clear structure for next phases
2. auth baseline exists (real or well-wired stub)
3. agency workspace model exists
4. jobs CRUD foundation works end-to-end at MVP level
5. dashboard shell exists and routes cleanly
6. project builds or runs in local dev without breaking existing baseline

---

## Output format expected from /autopilot
Return with:
1. what changed
2. files added/edited
3. what works now
4. what is deferred to Sprint 2
5. any real blocker only if unavoidable
