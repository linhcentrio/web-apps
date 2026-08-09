import { describe, it, expect, vi } from 'vitest'
import { auditLog, type AuditEntry } from '../../src/lib/audit'

function createMockDb() {
  const boundValues: unknown[] = []
  const runFn = vi.fn().mockResolvedValue({ success: true })
  const bindFn = vi.fn((...args: unknown[]) => {
    boundValues.push(...args)
    return { run: runFn }
  })
  const prepareFn = vi.fn(() => ({ bind: bindFn }))

  return {
    db: { prepare: prepareFn } as unknown as D1Database,
    prepareFn,
    bindFn,
    runFn,
    getBoundValues: () => boundValues,
  }
}

describe('auditLog', () => {
  it('inserts into audit_logs with auto-generated id and created_at', async () => {
    const { db, prepareFn, bindFn, runFn } = createMockDb()

    const entry: AuditEntry = {
      actorType: 'admin',
      actorId: 'admin_001',
      action: 'order.created',
      entityType: 'order',
      entityId: 'ord_abc123',
      before: null,
      after: { status: 'new' },
    }

    await auditLog(db, entry)

    expect(prepareFn).toHaveBeenCalledOnce()
    expect(prepareFn.mock.calls[0][0]).toContain('INSERT INTO audit_logs')
    expect(bindFn).toHaveBeenCalledOnce()
    expect(runFn).toHaveBeenCalledOnce()

    const args = bindFn.mock.calls[0]
    // id starts with 'audit_'
    expect(args[0]).toMatch(/^audit_/)
    // actorType
    expect(args[1]).toBe('admin')
    // actorId
    expect(args[2]).toBe('admin_001')
    // action
    expect(args[3]).toBe('order.created')
    // entityType
    expect(args[4]).toBe('order')
    // entityId
    expect(args[5]).toBe('ord_abc123')
    // before_json (null input → null)
    expect(args[6]).toBeNull()
    // after_json
    expect(JSON.parse(args[7])).toEqual({ status: 'new' })
    // created_at is ISO string
    expect(args[8]).toMatch(/^\d{4}-\d{2}-\d{2}T/)
  })

  it('sanitizes sensitive fields in before/after', async () => {
    const { db, bindFn } = createMockDb()

    const entry: AuditEntry = {
      actorType: 'system',
      action: 'user.updated',
      entityType: 'user',
      entityId: 'usr_001',
      before: { name: 'Alice', password_hash: 'abc123', token: 'secret-token' },
      after: { name: 'Alice', csrf_token: 'tok_xyz', secret: 'my-secret', email: 'a@b.com' },
    }

    await auditLog(db, entry)

    const args = bindFn.mock.calls[0]
    const beforeJson = JSON.parse(args[6])
    const afterJson = JSON.parse(args[7])

    // Sensitive fields are redacted
    expect(beforeJson.password_hash).toBe('[REDACTED]')
    expect(beforeJson.token).toBe('[REDACTED]')
    expect(afterJson.csrf_token).toBe('[REDACTED]')
    expect(afterJson.secret).toBe('[REDACTED]')

    // Non-sensitive fields are preserved
    expect(beforeJson.name).toBe('Alice')
    expect(afterJson.name).toBe('Alice')
    expect(afterJson.email).toBe('a@b.com')
  })

  it('handles null actorId and entityId', async () => {
    const { db, bindFn } = createMockDb()

    const entry: AuditEntry = {
      actorType: 'system',
      action: 'payment.orphan_received',
      entityType: 'payment',
    }

    await auditLog(db, entry)

    const args = bindFn.mock.calls[0]
    // actorId defaults to null
    expect(args[2]).toBeNull()
    // entityId defaults to null
    expect(args[5]).toBeNull()
    // before/after both null when undefined
    expect(args[6]).toBeNull()
    expect(args[7]).toBeNull()
  })

  it('handles undefined before/after as null', async () => {
    const { db, bindFn } = createMockDb()

    const entry: AuditEntry = {
      actorType: 'agent',
      actorId: 'agent_token',
      action: 'order.status_updated',
      entityType: 'order',
      entityId: 'ord_xyz',
    }

    await auditLog(db, entry)

    const args = bindFn.mock.calls[0]
    expect(args[6]).toBeNull()
    expect(args[7]).toBeNull()
  })
})
