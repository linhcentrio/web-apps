import { describe, it, expect } from 'vitest'
import {
  guardAdmin,
  guardAgent,
  checkCorsAllowlist,
  adminSessionCookie,
  clearAdminSessionCookie,
  ADMIN_SESSION_COOKIE,
  type Env,
} from '../../src/lib/auth'

function makeRequest(opts: {
  cookie?: string;
  authorization?: string;
  origin?: string;
} = {}): Request {
  const headers = new Headers()
  if (opts.cookie) headers.set('cookie', opts.cookie)
  if (opts.authorization) headers.set('authorization', opts.authorization)
  if (opts.origin) headers.set('origin', opts.origin)
  return new Request('https://example.com/api/admin/orders', {
    method: 'GET',
    headers,
  })
}

describe('guardAdmin', () => {
  const prodEnv: Env = { NODE_ENV: 'production', ADMIN_TOKEN: 'secret123' }
  const prodNoToken: Env = { NODE_ENV: 'production', ADMIN_TOKEN: '' }
  const prodUndefinedToken: Env = { NODE_ENV: 'production' }
  const devEnv: Env = { NODE_ENV: 'development', ADMIN_TOKEN: 'secret123' }
  const devNoToken: Env = { NODE_ENV: 'development' }

  it('returns 503 admin_disabled in production when ADMIN_TOKEN is empty', () => {
    const req = makeRequest({ cookie: `${ADMIN_SESSION_COOKIE}=anything` })
    const result = guardAdmin(req, prodNoToken)
    expect(result).toEqual({ ok: false, status: 503, message: 'admin_disabled' })
  })

  it('returns 503 admin_disabled in production when ADMIN_TOKEN is undefined', () => {
    const req = makeRequest({ cookie: `${ADMIN_SESSION_COOKIE}=anything` })
    const result = guardAdmin(req, prodUndefinedToken)
    expect(result).toEqual({ ok: false, status: 503, message: 'admin_disabled' })
  })

  it('returns 401 when no cookie header is present', () => {
    const req = makeRequest()
    const result = guardAdmin(req, prodEnv)
    expect(result).toEqual({ ok: false, status: 401, message: 'unauthorized' })
  })

  it('returns 401 when admin_session cookie is missing', () => {
    const req = makeRequest({ cookie: 'other_cookie=value' })
    const result = guardAdmin(req, prodEnv)
    expect(result).toEqual({ ok: false, status: 401, message: 'unauthorized' })
  })

  it('returns 401 when session does not match ADMIN_TOKEN', () => {
    const req = makeRequest({ cookie: `${ADMIN_SESSION_COOKIE}=wrongtoken` })
    const result = guardAdmin(req, prodEnv)
    expect(result).toEqual({ ok: false, status: 401, message: 'unauthorized' })
  })

  it('returns ok when session matches ADMIN_TOKEN', () => {
    const req = makeRequest({ cookie: `${ADMIN_SESSION_COOKIE}=secret123` })
    const result = guardAdmin(req, prodEnv)
    expect(result).toEqual({ ok: true, type: 'admin', sessionId: 'secret123' })
  })

  it('handles URL-encoded session cookie', () => {
    const token = 'secret+with spaces'
    const encoded = encodeURIComponent(token)
    const env: Env = { NODE_ENV: 'production', ADMIN_TOKEN: token }
    const req = makeRequest({ cookie: `${ADMIN_SESSION_COOKIE}=${encoded}` })
    const result = guardAdmin(req, env)
    expect(result).toEqual({ ok: true, type: 'admin', sessionId: token })
  })

  it('handles session cookie among multiple cookies', () => {
    const req = makeRequest({ cookie: `foo=bar; ${ADMIN_SESSION_COOKIE}=secret123; baz=qux` })
    const result = guardAdmin(req, prodEnv)
    expect(result).toEqual({ ok: true, type: 'admin', sessionId: 'secret123' })
  })

  it('in dev mode without ADMIN_TOKEN, accepts any session', () => {
    const req = makeRequest({ cookie: `${ADMIN_SESSION_COOKIE}=anything` })
    const result = guardAdmin(req, devNoToken)
    expect(result).toEqual({ ok: true, type: 'admin', sessionId: 'anything' })
  })

  it('in dev mode with ADMIN_TOKEN, still validates session', () => {
    const req = makeRequest({ cookie: `${ADMIN_SESSION_COOKIE}=wrongtoken` })
    const result = guardAdmin(req, devEnv)
    expect(result).toEqual({ ok: false, status: 401, message: 'unauthorized' })
  })
})

describe('guardAgent', () => {
  const prodEnv: Env = { NODE_ENV: 'production', AGENT_API_TOKEN: 'agent-secret' }
  const prodNoToken: Env = { NODE_ENV: 'production', AGENT_API_TOKEN: '' }
  const prodUndefinedToken: Env = { NODE_ENV: 'production' }
  const devEnv: Env = { NODE_ENV: 'development', AGENT_API_TOKEN: 'agent-secret' }
  const devNoToken: Env = { NODE_ENV: 'development' }

  it('returns 503 agent_api_disabled in production when AGENT_API_TOKEN is empty', () => {
    const req = makeRequest({ authorization: 'Bearer anything' })
    const result = guardAgent(req, prodNoToken)
    expect(result).toEqual({ ok: false, status: 503, message: 'agent_api_disabled' })
  })

  it('returns 503 agent_api_disabled in production when AGENT_API_TOKEN is undefined', () => {
    const req = makeRequest({ authorization: 'Bearer anything' })
    const result = guardAgent(req, prodUndefinedToken)
    expect(result).toEqual({ ok: false, status: 503, message: 'agent_api_disabled' })
  })

  it('returns 401 when no authorization header is present', () => {
    const req = makeRequest()
    const result = guardAgent(req, prodEnv)
    expect(result).toEqual({ ok: false, status: 401, message: 'unauthorized' })
  })

  it('returns 401 when authorization header is not Bearer format', () => {
    const req = makeRequest({ authorization: 'Basic dXNlcjpwYXNz' })
    const result = guardAgent(req, prodEnv)
    expect(result).toEqual({ ok: false, status: 401, message: 'unauthorized' })
  })

  it('returns 401 when bearer token does not match AGENT_API_TOKEN', () => {
    const req = makeRequest({ authorization: 'Bearer wrong-token' })
    const result = guardAgent(req, prodEnv)
    expect(result).toEqual({ ok: false, status: 401, message: 'unauthorized' })
  })

  it('returns ok when bearer token matches AGENT_API_TOKEN', () => {
    const req = makeRequest({ authorization: 'Bearer agent-secret' })
    const result = guardAgent(req, prodEnv)
    expect(result).toEqual({ ok: true, type: 'agent', token: 'agent-secret' })
  })

  it('in dev mode without AGENT_API_TOKEN, accepts any bearer', () => {
    const req = makeRequest({ authorization: 'Bearer anything' })
    const result = guardAgent(req, devNoToken)
    expect(result).toEqual({ ok: true, type: 'agent', token: 'anything' })
  })

  it('in dev mode with AGENT_API_TOKEN, still validates token', () => {
    const req = makeRequest({ authorization: 'Bearer wrong-token' })
    const result = guardAgent(req, devEnv)
    expect(result).toEqual({ ok: false, status: 401, message: 'unauthorized' })
  })

  it('does not reveal token information in error response', () => {
    const req = makeRequest({ authorization: 'Bearer wrong-token' })
    const result = guardAgent(req, prodEnv)
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.message).not.toContain('agent-secret')
      expect(result.message).not.toContain('wrong-token')
    }
  })
})

describe('checkCorsAllowlist', () => {
  it('returns true when origin is in the allowlist', () => {
    const req = makeRequest({ origin: 'https://admin.example.com' })
    expect(checkCorsAllowlist(req, 'https://admin.example.com,https://app.example.com')).toBe(true)
  })

  it('returns true for second origin in the list', () => {
    const req = makeRequest({ origin: 'https://app.example.com' })
    expect(checkCorsAllowlist(req, 'https://admin.example.com,https://app.example.com')).toBe(true)
  })

  it('returns false when origin is not in the allowlist', () => {
    const req = makeRequest({ origin: 'https://evil.com' })
    expect(checkCorsAllowlist(req, 'https://admin.example.com,https://app.example.com')).toBe(false)
  })

  it('returns false when no origin header is present', () => {
    const req = makeRequest()
    expect(checkCorsAllowlist(req, 'https://admin.example.com')).toBe(false)
  })

  it('returns false when allowedOrigins is empty string', () => {
    const req = makeRequest({ origin: 'https://admin.example.com' })
    expect(checkCorsAllowlist(req, '')).toBe(false)
  })

  it('handles whitespace in allowedOrigins', () => {
    const req = makeRequest({ origin: 'https://admin.example.com' })
    expect(checkCorsAllowlist(req, ' https://admin.example.com , https://app.example.com ')).toBe(true)
  })

  it('does not match partial origins', () => {
    const req = makeRequest({ origin: 'https://admin.example.com.evil.com' })
    expect(checkCorsAllowlist(req, 'https://admin.example.com')).toBe(false)
  })

  it('is case-sensitive for origins', () => {
    const req = makeRequest({ origin: 'https://Admin.Example.Com' })
    expect(checkCorsAllowlist(req, 'https://admin.example.com')).toBe(false)
  })
})

describe('adminSessionCookie', () => {
  it('generates cookie with correct attributes', () => {
    const cookie = adminSessionCookie('mytoken')
    expect(cookie).toContain(`${ADMIN_SESSION_COOKIE}=mytoken`)
    expect(cookie).toContain('HttpOnly')
    expect(cookie).toContain('Secure')
    expect(cookie).toContain('SameSite=Lax')
    expect(cookie).toContain('Path=/')
    expect(cookie).toContain('Max-Age=43200')
  })

  it('URL-encodes the token value', () => {
    const cookie = adminSessionCookie('token with spaces')
    expect(cookie).toContain(`${ADMIN_SESSION_COOKIE}=token%20with%20spaces`)
  })

  it('accepts custom maxAge', () => {
    const cookie = adminSessionCookie('mytoken', 3600)
    expect(cookie).toContain('Max-Age=3600')
  })
})

describe('clearAdminSessionCookie', () => {
  it('generates cookie with Max-Age=0', () => {
    const cookie = clearAdminSessionCookie()
    expect(cookie).toContain(`${ADMIN_SESSION_COOKIE}=`)
    expect(cookie).toContain('Max-Age=0')
    expect(cookie).toContain('HttpOnly')
    expect(cookie).toContain('Secure')
    expect(cookie).toContain('SameSite=Lax')
  })
})
