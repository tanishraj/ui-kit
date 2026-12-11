import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';

import {
  addResponsiveClass,
  addResponsiveVariable,
  createLayoutStyles,
  gapClasses,
  mergeLayoutStyle,
  spaceToCss,
  withBase,
} from './Box.helpers';

describe('addResponsiveVariable', () => {
  it('sets a base variable and class for a single value', () => {
    const layout = createLayoutStyles();

    addResponsiveVariable(layout, 4, 'layout-gap', gapClasses, spaceToCss);

    expect(layout.classNames).toEqual(['gap-(--layout-gap)']);
    expect(layout.style).toEqual({
      '--layout-gap': 'calc(var(--spacing) * 4)',
    });
  });

  it('adds classes only for the breakpoints given, in breakpoint order', () => {
    const layout = createLayoutStyles();

    addResponsiveVariable(
      layout,
      { lg: 8, base: 2 },
      'layout-gap',
      gapClasses,
      spaceToCss,
    );

    expect(layout.classNames).toEqual([
      'gap-(--layout-gap)',
      'lg:gap-(--layout-gap-lg)',
    ]);
    expect(layout.style).toEqual({
      '--layout-gap': 'calc(var(--spacing) * 2)',
      '--layout-gap-lg': 'calc(var(--spacing) * 8)',
    });
  });

  it('does nothing for undefined', () => {
    const layout = createLayoutStyles();

    addResponsiveVariable(
      layout,
      undefined,
      'layout-gap',
      gapClasses,
      spaceToCss,
    );

    expect(layout).toEqual({ classNames: [], style: {} });
  });
});

describe('addResponsiveClass', () => {
  it('adds the keyword class per breakpoint', () => {
    const layout = createLayoutStyles();
    const classes = {
      a: {
        base: 'a',
        sm: 'sm:a',
        md: 'md:a',
        lg: 'lg:a',
        xl: 'xl:a',
        '2xl': '2xl:a',
      },
      b: {
        base: 'b',
        sm: 'sm:b',
        md: 'md:b',
        lg: 'lg:b',
        xl: 'xl:b',
        '2xl': '2xl:b',
      },
    };

    addResponsiveClass<'a' | 'b'>(layout, { base: 'a', md: 'b' }, classes);

    expect(layout.classNames).toEqual(['a', 'md:b']);
  });
});

describe('withBase', () => {
  it('uses the default when nothing is given', () => {
    expect(withBase(undefined, 4)).toBe(4);
  });

  it('fills in a missing base breakpoint', () => {
    expect(withBase({ md: 8 }, 4)).toEqual({ base: 4, md: 8 });
  });

  it('keeps given values', () => {
    expect(withBase(2, 4)).toBe(2);
    expect(withBase({ base: 0, md: 8 }, 4)).toEqual({ base: 0, md: 8 });
  });
});

describe('mergeLayoutStyle', () => {
  it('returns the consumer style unchanged when there are no variables', () => {
    const style = { color: 'red' };

    expect(mergeLayoutStyle({}, style)).toBe(style);
    expect(mergeLayoutStyle({}, undefined)).toBeUndefined();
  });

  it('lets the consumer style override layout variables', () => {
    expect(
      mergeLayoutStyle({ '--layout-gap': '1rem' }, {
        '--layout-gap': '2rem',
      } as CSSProperties),
    ).toEqual({ '--layout-gap': '2rem' });
  });
});
