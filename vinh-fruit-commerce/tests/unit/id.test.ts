import { describe, it, expect } from 'vitest';
import { createId, generateOrderCode } from '../../src/lib/id';

describe('createId', () => {
  it('generates ID with correct prefix format', () => {
    const id = createId('ord');
    expect(id).toMatch(/^ord_[a-z0-9]{18}$/);
  });

  it('generates ID with different prefixes', () => {
    const cusId = createId('cus');
    const payId = createId('pay');
    expect(cusId).toMatch(/^cus_[a-z0-9]{18}$/);
    expect(payId).toMatch(/^pay_[a-z0-9]{18}$/);
  });

  it('generates unique IDs on successive calls', () => {
    const ids = new Set(Array.from({ length: 100 }, () => createId('test')));
    expect(ids.size).toBe(100);
  });
});

describe('generateOrderCode', () => {
  it('generates code with VF prefix and 6 alphanumeric chars', () => {
    const code = generateOrderCode();
    expect(code).toMatch(/^VF[0-9A-HJ-NP-Z]{6}$/);
  });

  it('generates 8-character total length', () => {
    const code = generateOrderCode();
    expect(code.length).toBe(8);
  });

  it('excludes confusing characters I and O', () => {
    // Generate many codes and verify none contain I or O
    const codes = Array.from({ length: 200 }, () => generateOrderCode());
    for (const code of codes) {
      expect(code).not.toContain('I');
      expect(code).not.toContain('O');
    }
  });

  it('generates unique codes on successive calls', () => {
    const codes = new Set(Array.from({ length: 100 }, () => generateOrderCode()));
    expect(codes.size).toBe(100);
  });
});
