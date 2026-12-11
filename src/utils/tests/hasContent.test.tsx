import { describe, expect, it } from 'vitest';

import { firstWithContent, hasContent } from '../hasContent';

describe('hasContent', () => {
  it('treats undefined, null, false and empty strings as empty', () => {
    expect(hasContent(undefined)).toBe(false);
    expect(hasContent(null)).toBe(false);
    expect(hasContent(false)).toBe(false);
    expect(hasContent('')).toBe(false);
  });

  it('treats text, zero and elements as content', () => {
    expect(hasContent('Required')).toBe(true);
    expect(hasContent(0)).toBe(true);
    expect(hasContent(<span />)).toBe(true);
  });
});

describe('firstWithContent', () => {
  it('skips empty values and returns the first with content', () => {
    expect(firstWithContent('', undefined, 'Caption', 'Hint')).toBe('Caption');
    expect(firstWithContent('Error', 'Caption')).toBe('Error');
    expect(firstWithContent('', null, false)).toBeUndefined();
  });
});
