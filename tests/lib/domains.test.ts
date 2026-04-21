import { describe, it, expect } from 'vitest';
import { getDomainColor, getDomainLabel, ALL_DOMAINS } from '@/lib/domains';

describe('domains', () => {
  it('returns color for known domain', () => {
    expect(getDomainColor('ai-ml')).toBe('#818cf8');
    expect(getDomainColor('devops')).toBe('#2dd4bf');
    expect(getDomainColor('finance')).toBe('#fbbf24');
  });

  it('returns fallback color for unknown domain', () => {
    expect(getDomainColor('nonexistent')).toBe('#64748b');
  });

  it('returns label for known domain', () => {
    expect(getDomainLabel('ai-ml')).toBe('AI Engineering');
    expect(getDomainLabel('devops')).toBe('DevOps');
  });

  it('has all 10 domains', () => {
    expect(ALL_DOMAINS).toHaveLength(10);
  });
});
