import type { AppContext } from '../types'

export function requireDb(c: { env: AppContext['Bindings'] }): D1Database {
  if (!c.env.DB) throw new Error('D1 binding DB is not configured')
  return c.env.DB
}

export async function all<T>(db: D1Database, sql: string, ...binds: unknown[]): Promise<T[]> {
  const result = await db.prepare(sql).bind(...binds).all<T>()
  return result.results ?? []
}

export async function first<T>(db: D1Database, sql: string, ...binds: unknown[]): Promise<T | null> {
  return await db.prepare(sql).bind(...binds).first<T>()
}
