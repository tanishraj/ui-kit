import { describe, expect, it } from 'vitest';

import {
  clamp,
  countDecimals,
  createNumberParser,
  roundTo,
  stepValue,
} from './NumberInput.helpers';

describe('countDecimals', () => {
  it('counts decimal places, including exponent notation', () => {
    expect(countDecimals(1)).toBe(0);
    expect(countDecimals(0.25)).toBe(2);
    expect(countDecimals(1e-7)).toBe(7);
    expect(countDecimals(Number.POSITIVE_INFINITY)).toBe(0);
  });
});

describe('roundTo and clamp', () => {
  it('removes floating-point noise', () => {
    expect(roundTo(0.1 + 0.2, 1)).toBe(0.3);
  });

  it('clamps to optional bounds', () => {
    expect(clamp(5, 0, 3)).toBe(3);
    expect(clamp(-1, 0)).toBe(0);
    expect(clamp(7)).toBe(7);
  });
});

describe('stepValue', () => {
  it('steps by the step amount without floating-point noise', () => {
    expect(stepValue({ value: 0.1, direction: 1, step: 0.2 })).toBe(0.2);
    expect(stepValue({ value: 0.2, direction: 1, step: 0.1 })).toBe(0.3);
  });

  it('snaps an off-grid value to the next grid point', () => {
    expect(stepValue({ value: 2.3, direction: 1, step: 1 })).toBe(3);
    expect(stepValue({ value: 2.3, direction: -1, step: 1 })).toBe(2);
  });

  it('counts the grid from min', () => {
    expect(stepValue({ value: 1, direction: 1, step: 5, min: 1 })).toBe(6);
  });

  it('moves by largeStep and rounds to the step grid', () => {
    expect(
      stepValue({ value: 1234, direction: 1, step: 0.5, largeStep: 5 }),
    ).toBe(1239);
    expect(
      stepValue({ value: 2.3, direction: -1, step: 1, largeStep: 10 }),
    ).toBe(-8);
    expect(
      stepValue({ value: 95, direction: 1, step: 1, largeStep: 10, max: 99 }),
    ).toBe(99);
  });

  it('clamps to the bounds', () => {
    expect(stepValue({ value: 9, direction: 1, step: 5, max: 10 })).toBe(10);
    expect(stepValue({ value: 1, direction: -1, step: 5, min: 0 })).toBe(0);
  });

  it('starts an empty value at min, or 0', () => {
    expect(stepValue({ value: null, direction: 1, step: 1, min: 5 })).toBe(5);
    expect(stepValue({ value: null, direction: -1, step: 1 })).toBe(0);
  });
});

describe('createNumberParser', () => {
  it('parses grouped and negative numbers', () => {
    const parse = createNumberParser(new Intl.NumberFormat('en-US'));

    expect(parse('1,234.5')).toBe(1234.5);
    expect(parse('-12')).toBe(-12);
    expect(parse('−12')).toBe(-12);
    expect(parse('.5')).toBe(0.5);
  });

  it('returns null for empty text and NaN for non-numbers', () => {
    const parse = createNumberParser(new Intl.NumberFormat('en-US'));

    expect(parse('  ')).toBeNull();
    expect(parse('abc')).toBeNaN();
    expect(parse('1.2.3')).toBeNaN();
    expect(parse('-')).toBeNaN();
  });

  it('uses the locale separators', () => {
    const parse = createNumberParser(new Intl.NumberFormat('de-DE'));

    expect(parse('1.234,5')).toBe(1234.5);
  });

  it('reads back its own currency and percent output', () => {
    const euro = new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    });
    const percent = new Intl.NumberFormat('en-US', { style: 'percent' });

    expect(createNumberParser(euro)(euro.format(-1234.5))).toBe(-1234.5);
    expect(createNumberParser(percent)('25%')).toBe(0.25);
    expect(createNumberParser(percent)('7')).toBe(0.07);
  });
});
