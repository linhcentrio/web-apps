/**
 * Double-submit cookie CSRF protection.
 *
 * Pattern:
 * 1. AdminLayout mints token → sets cookie `csrf_token` + injects hidden field
 * 2. Each mutation request sends token via header `x-csrf-token` or body `csrf_token`
 * 3. Auth guard compares cookie vs header/body
 *
 * Uses Web Crypto API (available in Cloudflare Workers).
 */

/**
 * Generate a cryptographically random CSRF token (64 hex characters = 32 bytes).
 */
export function generateCsrfToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Validate CSRF token by comparing the `csrf_token` cookie value
 * against the `x-csrf-token` header value.
 *
 * Returns true if both are present and match (constant-time comparison
 * is not strictly necessary here since both values are attacker-controlled,
 * but we compare strings directly for simplicity).
 */
export function validateCsrf(request: Request): boolean {
  const cookieHeader = request.headers.get('cookie');
  if (!cookieHeader) return false;

  const cookieToken = cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith('csrf_token='))
    ?.slice('csrf_token='.length);

  if (!cookieToken) return false;

  const headerToken = request.headers.get('x-csrf-token');

  if (headerToken && cookieToken === headerToken) return true;

  return false;
}
