import { createId } from './id';

const SENSITIVE_FIELDS = ['password_hash', 'token', 'csrf_token', 'secret'];

function sanitizeForLog(obj: unknown): string | null {
  if (obj == null) return null;
  const clone = { ...(obj as Record<string, unknown>) };
  for (const key of SENSITIVE_FIELDS) {
    if (key in clone) clone[key] = '[REDACTED]';
  }
  return JSON.stringify(clone);
}

export interface AuditEntry {
  actorType: 'user' | 'admin' | 'agent' | 'system';
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  before?: unknown;
  after?: unknown;
}

export async function auditLog(db: D1Database, entry: AuditEntry): Promise<void> {
  await db.prepare(
    `INSERT INTO audit_logs (id, actor_type, actor_id, action, entity_type, entity_id, before_json, after_json, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    createId('audit'),
    entry.actorType,
    entry.actorId ?? null,
    entry.action,
    entry.entityType,
    entry.entityId ?? null,
    sanitizeForLog(entry.before),
    sanitizeForLog(entry.after),
    new Date().toISOString()
  ).run();
}
