/**
 * Auth guard module — fail-closed authentication for Admin and Agent APIs.
 *
 * - guardAdmin: checks admin_session cookie, fail-closed when ADMIN_TOKEN empty in production
 * - guardAgent: checks Bearer token, fail-closed when AGENT_API_TOKEN empty in production
 * - checkCorsAllowlist: validates Origin header against comma-separated allowlist
 *
 * Cookie policy for admin session: HttpOnly, Secure, SameSite=Lax
 */

/**
 * Environment bindings required by the auth module.
 */
export interface Env {
  ADMIN_TOKEN?: string;
  AGENT_API_TOKEN?: string;
  NODE_ENV?: string;
  ADMIN_ALLOWED_ORIGINS?: string;
  AGENT_ALLOWED_ORIGINS?: string;
}

/**
 * Result of an auth guard check — discriminated union.
 */
export type AuthResult =
  | { ok: true; type: 'admin'; sessionId: string }
  | { ok: true; type: 'agent'; token: string }
  | { ok: false; status: 401 | 403 | 503; message: string };

/** Cookie name for admin session */
export const ADMIN_SESSION_COOKIE = 'admin_session';

/**
 * Build a Set-Cookie header value for the admin session.
 * Attributes: HttpOnly, Secure, SameSite=Lax, Path=/
 */
export function adminSessionCookie(token: string, maxAge = 60 * 60 * 12): string {
  return `${ADMIN_SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}

/**
 * Build a Set-Cookie header value that clears the admin session.
 */
export function clearAdminSessionCookie(): string {
  return `${ADMIN_SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

/**
 * Verify that the session value matches the configured admin token.
 * Uses simple string comparison — the session IS the token in this model.
 */
function verifySession(session: string, adminToken: string): boolean {
  return session === adminToken;
}

/**
 * Guard for Admin API and Admin UI routes.
 *
 * Fail-closed behavior:
 * - In production, if ADMIN_TOKEN is empty/unconfigured → 503 admin_disabled
 * - If session cookie is missing or invalid → 401 unauthorized
 */
export function guardAdmin(request: Request, env: Env): AuthResult {
  // Fail-closed: production + no ADMIN_TOKEN → 503
  if (env.NODE_ENV === 'production' && !env.ADMIN_TOKEN) {
    return { ok: false, status: 503, message: 'admin_disabled' };
  }

  // Check admin_session cookie
  const cookieHeader = request.headers.get('cookie');
  if (!cookieHeader) {
    return { ok: false, status: 401, message: 'unauthorized' };
  }

  const session = cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${ADMIN_SESSION_COOKIE}=`))
    ?.slice(`${ADMIN_SESSION_COOKIE}=`.length);

  if (!session) {
    return { ok: false, status: 401, message: 'unauthorized' };
  }

  const decodedSession = decodeURIComponent(session);

  // In non-production without ADMIN_TOKEN, accept any session
  if (!env.ADMIN_TOKEN) {
    return { ok: true, type: 'admin', sessionId: decodedSession };
  }

  if (verifySession(decodedSession, env.ADMIN_TOKEN)) {
    return { ok: true, type: 'admin', sessionId: decodedSession };
  }

  return { ok: false, status: 401, message: 'unauthorized' };
}

/**
 * Guard for Agent API routes.
 *
 * Fail-closed behavior:
 * - In production, if AGENT_API_TOKEN is empty/unconfigured → 503 agent_api_disabled
 * - If Bearer token is missing or doesn't match → 401 unauthorized
 * - Does not reveal token information in error responses
 */
export function guardAgent(request: Request, env: Env): AuthResult {
  // Fail-closed: production + no AGENT_API_TOKEN → 503
  if (env.NODE_ENV === 'production' && !env.AGENT_API_TOKEN) {
    return { ok: false, status: 503, message: 'agent_api_disabled' };
  }

  const authHeader = request.headers.get('authorization');
  const bearer = authHeader?.startsWith('Bearer ')
    ? authHeader.slice('Bearer '.length)
    : null;

  if (!bearer) {
    return { ok: false, status: 401, message: 'unauthorized' };
  }

  // In non-production without AGENT_API_TOKEN, accept any bearer
  if (!env.AGENT_API_TOKEN) {
    return { ok: true, type: 'agent', token: bearer };
  }

  if (bearer === env.AGENT_API_TOKEN) {
    return { ok: true, type: 'agent', token: bearer };
  }

  return { ok: false, status: 401, message: 'unauthorized' };
}

/**
 * Check if the request's Origin header is in the comma-separated allowlist.
 *
 * @param request - The incoming request
 * @param allowedOrigins - Comma-separated list of allowed origins (e.g. "https://admin.example.com,https://app.example.com")
 * @returns true if Origin is in the allowlist, false otherwise
 */
export function checkCorsAllowlist(request: Request, allowedOrigins: string): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  if (!allowedOrigins || allowedOrigins.trim() === '') return false;

  const allowed = allowedOrigins
    .split(',')
    .map((o) => o.trim())
    .filter((o) => o.length > 0);

  return allowed.includes(origin);
}
