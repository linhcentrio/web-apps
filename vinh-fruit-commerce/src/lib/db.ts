/**
 * D1 Database helper — type-safe wrappers around D1 prepared statements.
 * Provides `all`, `first`, `run`, and `batch` helpers.
 */

/**
 * Execute a query and return all matching rows.
 */
export async function all<T>(
  db: D1Database,
  query: string,
  ...params: unknown[]
): Promise<T[]> {
  const stmt = db.prepare(query).bind(...params);
  const result = await stmt.all<T>();
  return result.results ?? [];
}

/**
 * Execute a query and return the first matching row, or null if none.
 */
export async function first<T>(
  db: D1Database,
  query: string,
  ...params: unknown[]
): Promise<T | null> {
  const stmt = db.prepare(query).bind(...params);
  const row = await stmt.first<T>();
  return row ?? null;
}

/**
 * Execute a statement (INSERT, UPDATE, DELETE) and return the D1Result metadata.
 */
export async function run(
  db: D1Database,
  query: string,
  ...params: unknown[]
): Promise<D1Result> {
  const stmt = db.prepare(query).bind(...params);
  return stmt.run();
}

/**
 * Execute multiple prepared statements as an atomic batch (single transaction).
 * All statements succeed or all are rolled back.
 */
export async function batch(
  db: D1Database,
  statements: D1PreparedStatement[]
): Promise<D1Result[]> {
  return db.batch(statements);
}
