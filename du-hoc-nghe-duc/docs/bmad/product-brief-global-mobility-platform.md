# Product Brief — Global Career & Migration Platform

BMAD agents: Mary (Business Analyst) + John (Product Manager)
Date: 2026-05-03
Project: `du-hoc-nghe-duc`

## 1. Executive Summary

The current product is an MVP for German vocational education consulting. The target product is a multi-country career mobility platform that helps Vietnamese candidates find, compare, apply for, and track overseas study-work-migration pathways across Germany, Japan, South Korea, Taiwan, and Middle East markets.

The platform combines:

- Public marketing website for education, labor export, skilled migration, and settlement pathways.
- Job/order marketplace for overseas opportunities.
- Candidate portal for profile, applications, documents, and timeline tracking.
- Agency CRM for leads, counselors, case workflow, and document officers.
- AI chatbot/agent specialized for candidate consulting, lead qualification, job matching, and operations support.

## 2. Product Vision

Become the operating system for Vietnamese overseas career mobility: from first interest, to pathway selection, to application, to visa/document processing, to departure and long-term settlement.

## 3. Target Markets and Program Lines

### Germany

- Ausbildung / du học nghề Đức.
- Visa 18b / skilled worker recognition.
- Engineer visa / professional migration.
- Nursing, mechanic, hospitality, construction, IT, logistics.

### Japan

- Tokutei Ginou / specified skilled worker.
- Engineer/humanities/international services visa.
- Nursing care, food processing, agriculture, construction, manufacturing, IT engineer.

### South Korea

- EPS / E-9 labor route.
- Skilled worker and sector-specific programs where applicable.
- Manufacturing, agriculture, fisheries, construction, logistics.

### Taiwan

- Factory/manufacturing orders.
- Caregiving, construction, electronics, food processing.
- Low-to-mid skill labor migration.

### Middle East

- Hospitality, restaurant, hotel, aviation services, construction, domestic/industrial support.
- Both lower-skill and skilled technician routes.

## 4. Primary Personas

### Candidate

Vietnamese candidate exploring overseas work/study/migration. Needs clear information, trust, affordability, job/order comparison, eligibility guidance, and transparent progress tracking.

### Parent/Family Sponsor

Influences decision and financing. Needs trust signals, cost breakdown, visa risk explanation, timeline, success stories, and counselor contact.

### Counselor

Handles lead follow-up and consultation. Needs lead source, AI summary, candidate intent, eligibility score, recommended programs, and next action.

### Document Officer

Manages document checklist, translation, visa/application stages, expiry risk, and case notes.

### Agency Admin

Manages programs/orders, teams, leads, candidates, cases, and reporting across markets.

### Platform Admin

Controls multi-agency setup, compliance, audit, agent configuration, taxonomy, and platform-wide reporting.

### Employer/Partner (future)

Publishes overseas orders and reviews candidate shortlists through agency-controlled workflows.

## 5. Core Jobs To Be Done

### Candidate JTBD

- When I want to go overseas but do not know which route fits me, I want a guided quiz and AI consultant so I can identify realistic options.
- When I compare orders/programs, I want filters for country, salary, fees, requirements, language, deadline, and contract term so I can choose confidently.
- When I apply, I want a simple profile and document checklist so I know what to prepare next.
- When my case progresses, I want timeline updates so I do not have to repeatedly ask the counselor.

### Agency JTBD

- When leads arrive from web/chat/social, I want them centralized and scored so counselors know who to call first.
- When a candidate is qualified, I want to convert lead to candidate/application/case without retyping data.
- When processing documents, I want checklist and stage management so no case stalls unnoticed.
- When publishing orders, I want templates and AI assistance so content is accurate and fast.

## 6. Competitive / Reference Observations

Reference category patterns from EduGo and related overseas education/labor sites:

- Strong trust-first homepage with achievements, partner logos, counselor CTA, student stories.
- Country/program-specific landing pages with eligibility, costs, timeline, salary, and FAQ.
- Heavy use of lead forms and hotline/Zalo CTAs.
- Content marketing around visa, language requirements, and success cases.

Opportunity to differentiate:

- Add true order marketplace instead of static landing pages.
- Provide candidate portal and transparent timeline.
- Use AI matching and lead scoring, not only generic chatbot.
- Support multi-country and multi-skill-level routes from one platform.
- Give agencies an operating dashboard, not just a website.

## 7. MVP Scope

### Public Website

- Multi-market homepage.
- Country/program landing pages.
- Order marketplace with filters.
- Order detail page.
- Career/pathway quiz.
- Lead capture forms.
- AI chatbot widget.

### Candidate Portal

- Login demo and profile.
- Apply to order/program.
- View applications and timeline.
- Basic document checklist.

### Agency Portal

- Dashboard.
- Order management.
- Lead CRM with source tracking.
- Lead detail with notes and AI summary.
- Case/application workflow.
- Team roles: admin, counselor, document officer.

### AI Agent

- Candidate-facing consultant.
- Matching recommendations against available orders/programs.
- Lead qualification and scoring.
- Conversation summary.
- Counselor next-action suggestion.

## 8. Non-MVP / Later Scope

- Real payment collection.
- Employer/partner self-service portal.
- Full Zalo/Facebook/TikTok inbox integration.
- OCR/document upload validation.
- E-signature and contract generation.
- Native mobile app.
- Multi-language candidate UI beyond Vietnamese.

## 9. Success Metrics

### Growth/Funnel

- Visitor to lead conversion rate.
- Chat to lead conversion rate.
- Quiz completion rate.
- Order detail to apply rate.

### Operations

- Lead response time.
- Lead qualification rate.
- Application conversion rate.
- Cases stuck per stage.
- Document checklist completion time.

### Product Quality

- AI answer helpfulness rating.
- Candidate profile completion rate.
- Counselor adoption rate.
- Repeat visits to candidate portal.

## 10. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---:|---|
| Legal/compliance differences across countries | High | Maintain program-specific disclaimers, review content by agency admin, audit changes. |
| Misleading salary/fee information | High | Versioned orders, verified badges, expiry dates, admin approval before publish. |
| AI hallucination in visa consulting | High | Agent must ground responses in database/program rules and include escalation to counselor. |
| Data privacy for candidates | High | Consent, RBAC, audit logs, limited access by agency/role. |
| Too broad MVP | High | Start with marketplace + CRM + candidate basics; defer integrations/payments. |
| Inconsistent lead sources | Medium | Normalize all source metadata into lead tracking schema. |

## 11. Recommended Positioning

Vietnamese tagline candidates:

- "Sàn cơ hội việc làm, du học và định cư quốc tế cho người Việt."
- "Tìm lộ trình ra nước ngoài phù hợp: học nghề, làm việc, kỹ sư, định cư."
- "Từ tư vấn đến hồ sơ, visa và xuất cảnh — một nền tảng duy nhất."

## 12. Immediate Product Decisions Needed

1. Brand name: keep `Nghề Đức` or rebrand to broader platform.
2. First target markets for launch: Germany + Japan + Korea + Taiwan + Middle East, or staged release.
3. Whether fees can be shown publicly per order/program.
4. Whether employers/partners will have access in MVP.
5. Compliance owner for country-specific content.
