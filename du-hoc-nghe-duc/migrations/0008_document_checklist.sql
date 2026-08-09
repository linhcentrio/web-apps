-- Candidate document checklist for Phase 2 operations
CREATE TABLE IF NOT EXISTS candidate_documents (
  id TEXT PRIMARY KEY,
  candidate_id TEXT NOT NULL,
  application_id TEXT,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'missing',
  file_url TEXT,
  note TEXT,
  due_date TEXT,
  reviewed_by TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (candidate_id) REFERENCES candidates(id),
  FOREIGN KEY (application_id) REFERENCES applications(id),
  FOREIGN KEY (reviewed_by) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_candidate_documents_candidate_id ON candidate_documents(candidate_id);
CREATE INDEX IF NOT EXISTS idx_candidate_documents_application_id ON candidate_documents(application_id);
CREATE INDEX IF NOT EXISTS idx_candidate_documents_status ON candidate_documents(status);

INSERT OR IGNORE INTO users (id, email, password_hash, auth_provider, full_name, phone, role, status, created_at, updated_at) VALUES
('candidate-user-1', 'candidate@demo.vn', NULL, 'demo', 'Nguyen Van A', '0912345678', 'candidate', 'active', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO candidates (id, user_id, full_name, phone, email, province, education_level, german_level, target_careers, created_at, updated_at) VALUES
('candidate-1', 'candidate-user-1', 'Nguyen Van A', '0912345678', 'candidate@demo.vn', 'Ha Noi', 'THPT', 'A2', '["nursing","mechanic"]', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO applications (id, candidate_id, job_id, agency_id, status, current_stage, created_at, updated_at) VALUES
('application-1', 'candidate-1', 'job-japan-caregiver-1', 'agency-1', 'submitted', 'docs_collecting', datetime('now'), datetime('now'));

INSERT OR IGNORE INTO candidate_documents (id, candidate_id, application_id, type, title, status, note, due_date, created_at, updated_at) VALUES
('doc-candidate-1-passport', 'candidate-1', 'application-1', 'passport', 'Hộ chiếu còn hạn', 'submitted', 'Ứng viên đã gửi bản scan, chờ officer duyệt.', '2026-06-15', datetime('now'), datetime('now')),
('doc-candidate-1-diploma', 'candidate-1', 'application-1', 'diploma', 'Bằng tốt nghiệp THPT', 'missing', 'Cần upload bản scan rõ 2 mặt.', '2026-06-20', datetime('now'), datetime('now')),
('doc-candidate-1-language', 'candidate-1', 'application-1', 'language_certificate', 'Chứng chỉ ngoại ngữ', 'needs_revision', 'Bổ sung chứng chỉ mới nhất hoặc giấy xác nhận lớp học.', '2026-07-01', datetime('now'), datetime('now')),
('doc-candidate-1-cv', 'candidate-1', 'application-1', 'cv', 'CV theo mẫu agency', 'approved', 'Đã duyệt bản CV tiếng Việt.', '2026-06-10', datetime('now'), datetime('now'));
