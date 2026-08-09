import { describe, it, expect } from 'vitest'
import { normalizePhone } from '../../src/lib/phone'

describe('normalizePhone', () => {
  it('removes spaces from phone number', () => {
    expect(normalizePhone('0912 345 678')).toBe('0912345678')
  })

  it('removes dashes and spaces', () => {
    expect(normalizePhone('091-234-5678')).toBe('0912345678')
  })

  it('preserves leading + and removes non-digit chars', () => {
    expect(normalizePhone('+84 912-345-678')).toBe('+84912345678')
  })

  it('trims whitespace around the input', () => {
    expect(normalizePhone('  0912345678  ')).toBe('0912345678')
  })

  it('handles already normalized number', () => {
    expect(normalizePhone('0912345678')).toBe('0912345678')
  })

  it('handles already normalized number with +', () => {
    expect(normalizePhone('+84912345678')).toBe('+84912345678')
  })

  it('removes parentheses and dots', () => {
    expect(normalizePhone('(+84) 91.234.5678')).toBe('+84912345678')
  })

  it('is idempotent — calling twice gives same result', () => {
    const inputs = [
      '0912 345 678',
      '+84 912-345-678',
      '(091) 234-5678',
      '+84912345678',
    ]
    for (const input of inputs) {
      const once = normalizePhone(input)
      const twice = normalizePhone(once)
      expect(twice).toBe(once)
    }
  })
})
