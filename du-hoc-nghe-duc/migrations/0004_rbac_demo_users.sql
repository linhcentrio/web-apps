-- Add demo users for all RBAC roles required by planning/DATA_MODEL_AND_RBAC.md.
-- Keep this migration self-contained so a fresh D1 can apply without running seeds first.
INSERT OR IGNORE INTO users (id, email, password_hash, auth_provider, full_name, phone, role, status, created_at, updated_at)
VALUES
  ('user-admin-1', 'admin@ngheduc.vn', NULL, 'demo', 'Agency Admin Demo', '0900000001', 'agency_admin', 'active', datetime('now'), datetime('now')),
  ('user-counselor-1', 'counselor@ngheduc.vn', NULL, 'demo', 'Counselor Demo', '0900000002', 'counselor', 'active', datetime('now'), datetime('now')),
  ('user-platform-1', 'platform@ngheduc.vn', NULL, 'demo', 'Platform Admin Demo', '0900000000', 'platform_admin', 'active', datetime('now'), datetime('now')),
  ('user-docs-1', 'docs@ngheduc.vn', NULL, 'demo', 'Document Officer Demo', '0900000003', 'document_officer', 'active', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO agencies (id, name, slug, contact_name, contact_phone, contact_email, status, created_at, updated_at)
VALUES
  ('agency-1', 'NgheDuc Agency Demo', 'ngheduc-agency-demo', 'Agency Admin Demo', '0900000001', 'admin@ngheduc.vn', 'active', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO agency_members (id, agency_id, user_id, role_in_agency)
VALUES
  ('agency-member-0', 'agency-1', 'user-platform-1', 'admin'),
  ('agency-member-1', 'agency-1', 'user-admin-1', 'owner'),
  ('agency-member-2', 'agency-1', 'user-counselor-1', 'counselor'),
  ('agency-member-3', 'agency-1', 'user-docs-1', 'document_officer');
