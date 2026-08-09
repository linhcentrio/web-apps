# BMAD Planning Artifacts

Generated for the multi-country overseas career mobility platform expansion.

## Documents

1. [Product Brief — Global Career & Migration Platform](./product-brief-global-mobility-platform.md)
2. [PRD — Global Career & Migration Platform MVP](./prd-global-mobility-platform-mvp.md)
3. [Architecture — Global Career & Migration Platform](./architecture-global-mobility-platform.md)
4. [UX Design Spec — Global Career & Migration Platform](./ux-design-spec-global-mobility-platform.md)
5. [Epics and Stories — Global Career & Migration Platform](./epics-and-stories-global-mobility-platform.md)
6. [Implementation Readiness Review — Global Career & Migration Platform](./implementation-readiness-review-global-mobility-platform.md)

## Implementation Notes

- Phase 1 marketplace foundation is implemented with agency jobs/orders, candidate portal, applications, lead notes, and multi-channel lead seed data.
- 2026-05-03 slice extends candidate profiles with target countries, preferred cities, language levels, budget, earliest departure, and richer Japan/Korea/Taiwan/Middle East mock orders.
- `/api/agent/chat` now grounds answers in current published marketplace jobs, falls back deterministically without an LLM key, captures a chatbot lead when the user provides a phone/Zalo number, and persists conversation transcript metadata for CRM follow-up.

## Recommended Next Steps

1. Surface the new multi-country candidate fields in the profile UI with country chips and matching scores.
2. Add lead detail/conversion screens for counselor follow-up and candidate creation.
3. Add E2E smoke coverage for `/api/agent/chat`, lead capture, and country-filtered marketplace results.
4. Re-run readiness review after the next production deploy.
