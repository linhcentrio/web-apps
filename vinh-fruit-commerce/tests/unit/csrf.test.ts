import { describe, it, expect } from 'vitest'
import { generateCsrfToken, validateCsrf } from '../../src/lib/csrf'

describe('generateCsrfToken', () => {
  it('generates a 64-character hex string', () => {
    const token = generateCsrfToken()
    expect(token).toHaveLength(64)
    expect(token).toMatch(/^[0-9a-f]{64}$/)
  })

  it('generates unique tokens on each call', () => {
    const tokens = new Set(Array.from({ length: 10 }, () => generateCsrfToken()))
    expect(tokens.size).toBe(10)
  })
})

describe('validateCsrf', () => {
  function makeRequest(cookie?: string, header?: string): Request {
    const headers = new Headers()
    if (cookie) headers.set('cookie', cookie)
    if (header) headers.set('x-csrf-token', header)
    return new Request('https://example.com/api/admin/orders', {
      method: 'POST',
      headers,
    })
  }

  it('returns true when cookie and header match', () => {
    const token = generateCsrfToken()
    const req = makeRequest(`csrf_token=${token}`, token)
    expect(validateCsrf(req)).toBe(true)
  })

  it('returns false when cookie is missing', () => {
    const token = generateCsrfToken()
    const req = makeRequest(undefined, token)
    expect(validateCsrf(req)).toBe(false)
  })

  it('returns false when header is missing', () => {
    const token = generateCsrfToken()
    const req = makeRequest(`csrf_token=${token}`, undefined)
    expect(validateCsrf(req)).toBe(false)
  })

  it('returns false when cookie and header do not match', () => {
    const token1 = generateCsrfToken()
    const token2 = generateCsrfToken()
    const req = makeRequest(`csrf_token=${token1}`, token2)
    expect(validateCsrf(req)).toBe(false)
  })

  it('returns false when cookie header is empty string', () => {
    const req = makeRequest('', 'sometoken')
    expect(validateCsrf(req)).toBe(false)
  })

  it('handles csrf_token among multiple cookies', () => {
    const token = generateCsrfToken()
    const req = makeRequest(`session=abc123; csrf_token=${token}; other=xyz`, token)
    expect(validateCsrf(req)).toBe(true)
  })

  it('returns false when csrf_token cookie name is a prefix of another cookie', () => {
    const token = generateCsrfToken()
    // csrf_token_extra should not match csrf_token
    const req = makeRequest(`csrf_token_extra=${token}`, token)
    expect(validateCsrf(req)).toBe(false)
  })
})
