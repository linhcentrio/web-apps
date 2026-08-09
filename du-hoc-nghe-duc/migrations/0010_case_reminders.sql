CREATE TABLE IF NOT EXISTS case_reminders (
  id TEXT PRIMARY KEY,
  application_id TEXT NOT NULL,
  agency_id TEXT NOT NULL,
  lead_id TEXT,
  owner_user_id TEXT,
  title TEXT NOT NULL,
  note TEXT,
  due_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (application_id) REFERENCES applications(id),
  FOREIGN KEY (agency_id) REFERENCES agencies(id),
  FOREIGN KEY (lead_id) REFERENCES leads(id),
  FOREIGN KEY (owner_user_id) REFERENCES users(id),
  FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_case_reminders_agency_due ON case_reminders(agency_id, status, due_at);
CREATE INDEX IF NOT EXISTS idx_case_reminders_application ON case_reminders(application_id, due_at);
