import { describe, it, expect } from 'vitest';
import { formatVND, parseVND } from '../../src/lib/money';

describe('formatVND', () => {
  it('formats a typical amount with dot separator and đ suffix', () => {
    expect(formatVND(150000)).toBe('150.000đ');
  });

  it('formats zero', () => {
    expect(formatVND(0)).toBe('0đ');
  });

  it('formats negative numbers', () => {
    expect(formatVND(-50000)).toBe('-50.000đ');
  });

  it('formats small amounts without separator', () => {
    expect(formatVND(500)).toBe('500đ');
  });

  it('formats large amounts with multiple separators', () => {
    expect(formatVND(1500000)).toBe('1.500.000đ');
  });

  it('rounds fractional amounts', () => {
    expect(formatVND(150000.7)).toBe('150.001đ');
    expect(formatVND(150000.3)).toBe('150.000đ');
  });

  it('handles NaN and Infinity gracefully', () => {
    expect(formatVND(NaN)).toBe('0đ');
    expect(formatVND(Infinity)).toBe('0đ');
    expect(formatVND(-Infinity)).toBe('0đ');
  });
});

describe('parseVND', () => {
  it('parses a typical VND string', () => {
    expect(parseVND('150.000đ')).toBe(150000);
  });

  it('parses zero', () => {
    expect(parseVND('0đ')).toBe(0);
  });

  it('parses negative amounts', () => {
    expect(parseVND('-50.000đ')).toBe(-50000);
  });

  it('parses strings without đ suffix', () => {
    expect(parseVND('150.000')).toBe(150000);
  });

  it('parses strings with spaces', () => {
    expect(parseVND(' 150.000đ ')).toBe(150000);
  });

  it('returns 0 for empty string', () => {
    expect(parseVND('')).toBe(0);
  });

  it('returns 0 for invalid strings', () => {
    expect(parseVND('invalid')).toBe(0);
    expect(parseVND('abc123')).toBe(0);
  });

  it('returns 0 for non-string input', () => {
    expect(parseVND(null as unknown as string)).toBe(0);
    expect(parseVND(undefined as unknown as string)).toBe(0);
  });

  it('roundtrips with formatVND', () => {
    expect(parseVND(formatVND(150000))).toBe(150000);
    expect(parseVND(formatVND(0))).toBe(0);
    expect(parseVND(formatVND(1500000))).toBe(1500000);
  });
});
