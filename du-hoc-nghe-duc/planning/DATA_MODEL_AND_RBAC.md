# Du Học Nghề Đức — MVP Data Model + RBAC

## Core entities
### users
- id
- email
- password_hash / auth_provider
- full_name
- phone
- role
- status
- created_at
- updated_at

### agencies
- id
- name
- slug
- contact_name
- contact_phone
- contact_email
- status
- created_at
- updated_at

### agency_members
- id
- agency_id
- user_id
- role_in_agency

### candidates
- id
- user_id
- full_name
- phone
- email
- date_of_birth
- province
- education_level
- german_level
- status

### jobs
- id
- agency_id
- title
- slug
- category
- location_germany
- salary_range
- requirements
- benefits
- quantity
- deadline
- status
- ai_generated_version_id
- created_at
- updated_at

### job_ai_versions
- id
- job_id
- input_prompt_summary
- generated_title
- generated_content
- generated_cta
- created_by
- created_at

### leads
- id
- candidate_id (nullable)
- agency_id (nullable)
- source
- source_detail
- full_name
- phone
- email
- interested_job_id
- interested_category
- summary
- stage
- score
- owner_user_id
- created_at
- updated_at

### conversations
- id
- candidate_id (nullable)
- lead_id (nullable)
- channel
- transcript_json
- extracted_profile_json
- summary
- created_at

### applications
- id
- candidate_id
- job_id
- agency_id
- status
- created_at
- updated_at

### candidate_cases
- id
- candidate_id
- application_id
- agency_id
- owner_user_id
- current_stage
- note
- created_at
- updated_at

### case_stages
- id
- case_id
- stage_code
- stage_name
- status
- started_at
- completed_at
- note

## Recommended stage codes
- lead_new
- advised
- contract_signed
- docs_collecting
- language_training
- visa_preparing
- visa_granted
- waiting_departure
- departed

## RBAC
### platform_admin
- full access

### agency_admin
- manage agency profile
- manage jobs
- view/manage leads of own agency
- view candidate cases of own agency

### counselor
- view/manage leads
- update candidate cases
- update stage/note
- cannot manage agency billing/settings sâu

### document_officer
- update docs/case stages
- view assigned cases

### candidate
- view own profile
- view own applications
- view own timeline/case status
- chat with AI assistant

## Permission summary
- agency_admin: jobs.create/update/publish, leads.view/manage, cases.view/manage
- counselor: leads.manage, cases.manage_limited
- document_officer: cases.docs_update
- candidate: self.read/self.update_limited
