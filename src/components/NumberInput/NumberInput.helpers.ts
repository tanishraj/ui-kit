const EPSILON = 1e-9;
const BIDI_MARKS = /[‎‏؜]/g;
const NUMERIC_BODY = /^\d*\.?\d*$/;

/** Decimal places in a number, including ones written with an exponent (1e-7). */
export const countDecimals = (value: number): number => {
  if (!Number.isFinite(value)) {
    return 0;
  }

  const [mantissa = '', exponent = '0'] = value.toString().split('e');
  const fraction = mantissa.split('.')[1] ?? '';

  return Math.max(0, fraction.length - Number(exponent));
};

/** Rounds away floating-point noise, e.g. 0.1 + 0.2 → 0.3 at 1 decimal. */
export const roundTo = (value: number, decimals: number) =>
  Number(value.toFixed(Math.min(100, Math.max(0, decimals))));

export const clamp = (value: number, min?: number, max?: number) => {
  let result = value;

  if (max !== undefined && result > max) {
    result = max;
  }

  if (min !== undefined && result < min) {
    result = min;
  }

  return result;
};

interface StepOptions {
  value: number | null;
  direction: 1 | -1;
  step: number;
  /** Moves by this amount instead, then rounds to the nearest `step`. */
  largeStep?: number | undefined;
  min?: number | undefined;
  max?: number | undefined;
}

/**
 * Moves one step in `direction`, snapping to the step grid that starts at
 * `min` (or 0). A value between grid points moves to the next grid point,
 * like the native number input. With `largeStep`, moves by that amount and
 * rounds to the nearest grid point. An empty value starts at `min` (or 0).
 */
export const stepValue = ({
  value,
  direction,
  step,
  largeStep,
  min,
  max,
}: StepOptions): number => {
  const base = min ?? 0;
  const precision = Math.max(countDecimals(step), countDecimals(base));

  if (value === null) {
    return clamp(base, min, max);
  }

  if (largeStep !== undefined) {
    const target = value + direction * largeStep;
    const snapped = base + Math.round((target - base) / step) * step;

    return clamp(roundTo(snapped, precision), min, max);
  }

  const position = (value - base) / step;
  const nearest = Math.round(position);
  const onGrid = Math.abs(position - nearest) < EPSILON;
  let nextPosition: number;

  if (direction === 1) {
    nextPosition = onGrid ? nearest + 1 : Math.ceil(position);
  } else {
    nextPosition = onGrid ? nearest - 1 : Math.floor(position);
  }

  return clamp(roundTo(base + nextPosition * step, precision), min, max);
};

const toCharacters = (text: string) => text.split('');

/**
 * Builds a parser for text produced by `formatter`, or typed by someone
 * using the same locale. Returns `null` for empty text and `NaN` for text
 * that isn't a number.
 */
export const createNumberParser = (formatter: Intl.NumberFormat) => {
  const { locale, style } = formatter.resolvedOptions();
  const plain = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    useGrouping: true,
  });
  const decimal = plain.format(1.5).replace(/\d/g, '') || '.';
  const group = plain.format(11111.5).replace(/\d/g, '').replace(decimal, '');
  // Currency symbols, percent signs and spacing the format adds around digits.
  const affixes = toCharacters(
    `${formatter.format(1)}${formatter.format(-1)}`
      .replace(/\d/g, '')
      .replace(BIDI_MARKS, ''),
  ).filter(
    character =>
      character !== decimal && character !== '-' && character !== '−',
  );

  return (text: string): number | null => {
    let normalized = text.replace(BIDI_MARKS, '').replace(/−/g, '-');

    toCharacters(group).forEach(character => {
      normalized = normalized.split(character).join('');
    });
    affixes.forEach(character => {
      normalized = normalized.split(character).join('');
    });
    normalized = normalized.replace(/\s/g, '');

    if (normalized === '') {
      return null;
    }

    const sign = normalized.charAt(0) === '-' ? -1 : 1;
    const unsigned = /^[+-]/.test(normalized)
      ? normalized.slice(1)
      : normalized;
    const body = unsigned.split(decimal).join('.');

    if (!NUMERIC_BODY.test(body) || !/\d/.test(body)) {
      return Number.NaN;
    }

    const parsed = sign * Number(body);

    return style === 'percent'
      ? Number((parsed / 100).toPrecision(15))
      : parsed;
  };
};
