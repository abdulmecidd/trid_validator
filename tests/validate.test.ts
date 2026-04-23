import { describe, it, expect } from 'vitest';
import { validateTRID } from '../src/validate';

describe('validateTRID', () => {
  it('accept valid TRID', () => {
    expect(validateTRID('10000000146')).toBe(true);
  });

  it('reject TRID with less than 11 digits', () => {
    expect(validateTRID('1234567890')).toBe(false);
  });

  it('reject TRID with more than 11 digits', () => {
    expect(validateTRID('123456789012')).toBe(false);
  });

  it('reject TRID with non-digit characters', () => {
    expect(validateTRID('1234567890a')).toBe(false);
  });

  it('reject TRID starting with 0', () => {
    expect(validateTRID('01234567890')).toBe(false);
  });

  it('reject empty string', () => {
    expect(validateTRID('')).toBe(false);
  });

  it('reject TRID with 10th digit checksum error', () => {
    expect(validateTRID('10000000156')).toBe(false);
  });

  it('reject TRID with 11th digit checksum error', () => {
    expect(validateTRID('10000000147')).toBe(false);
  });
});

