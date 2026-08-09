-- Local demo seed data for Sprint 1/Sprint 2 development

INSERT OR IGNORE INTO users (id, email, password_hash, auth_provider, full_name, phone, role, status, created_at, updated_at) VALUES
  ('user-admin-1', 'admin@ngheduc.vn', NULL, 'demo', 'Agency Admin Demo', '0900000001', 'agency_admin', 'active', datetime('now'), datetime('now')),
  ('user-counselor-1', 'counselor@ngheduc.vn', NULL, 'demo', 'Counselor Demo', '0900000002', 'counselor', 'active', datetime('now'), datetime('now')),
  ('candidate-user-1', 'candidate@demo.vn', NULL, 'demo', 'Nguyen Van A', '0912345678', 'candidate', 'active', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO agencies (id, name, slug, contact_name, contact_phone, contact_email, status, created_at, updated_at) VALUES
  ('agency-1', 'NgheDuc Agency Demo', 'ngheduc-agency-demo', 'Agency Admin Demo', '0900000001', 'admin@ngheduc.vn', 'active', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO agency_members (id, agency_id, user_id, role_in_agency) VALUES
  ('agency-member-1', 'agency-1', 'user-admin-1', 'owner'),
  ('agency-member-2', 'agency-1', 'user-counselor-1', 'counselor');

INSERT OR IGNORE INTO jobs (id, agency_id, title, slug, category, location_germany, salary_range, requirements, benefits, quantity, deadline, status, created_by, created_at, updated_at) VALUES
  ('job-1', 'agency-1', 'Dieu duong vien Ausbildung tai Berlin', 'dieu-duong-vien-ausbildung-tai-berlin', 'nursing', 'Berlin', '1.200EUR - 1.350EUR/thang trong thoi gian hoc nghe', 'Tot nghiep THPT, tieng Duc B1, yeu thich cham soc suc khoe.', 'Hoc phi 0d, ho tro nha o, lo trinh dinh cu ro rang.', 12, '2026-08-30', 'published', 'user-admin-1', datetime('now'), datetime('now')),
  ('job-2', 'agency-1', 'Co khi cong nghiep tai Bayern', 'co-khi-cong-nghiep-tai-bayern', 'mechanic', 'Bayern', '1.100EUR - 1.300EUR/thang trong thoi gian hoc nghe', 'Tot nghiep THPT, nen tang ky thuat co ban, tieng Duc A2-B1.', 'Co luong, ho tro luyen phong van, ky tuc xa gioi thieu.', 8, '2026-09-15', 'draft', 'user-admin-1', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO candidates (id, user_id, full_name, phone, email, province, education_level, german_level, target_careers, created_at, updated_at) VALUES
  ('candidate-1', 'candidate-user-1', 'Nguyen Van A', '0912345678', 'candidate@demo.vn', 'Ha Noi', 'THPT', 'A2', '["nursing","mechanic"]', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO applications (id, candidate_id, job_id, agency_id, status, current_stage, created_at, updated_at) VALUES
  ('application-1', 'candidate-1', 'job-1', 'agency-1', 'submitted', 'advised', datetime('now'), datetime('now'));
