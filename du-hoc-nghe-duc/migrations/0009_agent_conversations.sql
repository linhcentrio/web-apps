CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY,
  lead_id TEXT,
  agency_id TEXT,
  source TEXT NOT NULL DEFAULT 'agent_chat',
  user_message TEXT NOT NULL,
  assistant_response TEXT NOT NULL,
  intent TEXT,
  matched_job_ids TEXT,
  metadata TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (lead_id) REFERENCES leads(id),
  FOREIGN KEY (agency_id) REFERENCES agencies(id)
);

CREATE INDEX IF NOT EXISTS idx_conversations_lead_created ON conversations(lead_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_conversations_agency_created ON conversations(agency_id, created_at DESC);
