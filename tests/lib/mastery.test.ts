import { describe, it, expect } from 'vitest';
import { getMasteryLevel, getMasteryColor } from '@/lib/mastery';

describe('mastery', () => {
  it('returns correct level for value ranges', () => {
    expect(getMasteryLevel(0)).toBe('newcomer');
    expect(getMasteryLevel(15)).toBe('newcomer');
    expect(getMasteryLevel(20)).toBe('learning');
    expect(getMasteryLevel(45)).toBe('learning');
    expect(getMasteryLevel(50)).toBe('familiar');
    expect(getMasteryLevel(75)).toBe('proficient');
    expect(getMasteryLevel(90)).toBe('mastered');
    expect(getMasteryLevel(100)).toBe('mastered');
  });

  it('returns correct color for each level', () => {
    expect(getMasteryColor(10)).toBe('#6b7280');
    expect(getMasteryColor(30)).toBe('#d97756');
    expect(getMasteryColor(60)).toBe('#e8c468');
    expect(getMasteryColor(80)).toBe('#6ecfb0');
    expect(getMasteryColor(95)).toBe('#c4a0f5');
  });
});
