import { describe, it, expect } from 'vitest';
import { sm2, ratingToQuality, SM2State } from '../../src/lib/sm2';

const DEFAULT_STATE: SM2State = {
  ease: 2.5,
  interval: 1,
  repetitions: 0,
};

// Fixed date for deterministic nextReview assertions
const FIXED_DATE = new Date('2026-04-11T12:00:00Z');

function expectedDate(daysFromNow: number): string {
  const d = new Date(FIXED_DATE);
  d.setUTCDate(d.getUTCDate() + daysFromNow);
  return d.toISOString().slice(0, 10);
}

describe('sm2 — correct answers (quality >= 3)', () => {
  it('first correct review: interval becomes 1, repetitions becomes 1', () => {
    const result = sm2(4, DEFAULT_STATE);
    expect(result.repetitions).toBe(1);
    expect(result.interval).toBe(1);
  });

  it('second correct review: interval becomes 6', () => {
    const afterFirst = sm2(4, DEFAULT_STATE);
    const result = sm2(4, afterFirst);
    expect(result.repetitions).toBe(2);
    expect(result.interval).toBe(6);
  });

  it('third correct review: interval = round(previous interval * ease)', () => {
    const afterFirst = sm2(4, DEFAULT_STATE);
    const afterSecond = sm2(4, afterFirst);
    const result = sm2(4, afterSecond);
    expect(result.repetitions).toBe(3);
    expect(result.interval).toBe(Math.round(afterSecond.interval * afterSecond.ease));
  });
});

describe('sm2 — incorrect answers (quality < 3)', () => {
  it('quality 0: resets repetitions to 0 and interval to 1', () => {
    const result = sm2(0, { ease: 2.5, interval: 20, repetitions: 5 });
    expect(result.repetitions).toBe(0);
    expect(result.interval).toBe(1);
  });

  it('quality 1 (again): resets correctly', () => {
    const result = sm2(1, { ease: 2.5, interval: 6, repetitions: 2 });
    expect(result.repetitions).toBe(0);
    expect(result.interval).toBe(1);
  });

  it('quality 2 (hard, incorrect threshold): resets correctly', () => {
    const result = sm2(2, { ease: 2.5, interval: 6, repetitions: 2 });
    expect(result.repetitions).toBe(0);
    expect(result.interval).toBe(1);
  });

  it('ease stays the same on incorrect answer', () => {
    const state: SM2State = { ease: 2.1, interval: 6, repetitions: 2 };
    const result = sm2(1, state);
    expect(result.ease).toBe(2.1);
  });
});

describe('sm2 — ease factor', () => {
  it('ease decreases with lower quality (quality 3 vs 5)', () => {
    const withQuality3 = sm2(3, DEFAULT_STATE);
    const withQuality5 = sm2(5, DEFAULT_STATE);
    expect(withQuality3.ease).toBeLessThan(withQuality5.ease);
  });

  it('ease factor never drops below 1.3', () => {
    let state: SM2State = { ease: 1.3, interval: 1, repetitions: 0 };
    // Apply many poor-quality correct answers
    for (let i = 0; i < 10; i++) {
      state = sm2(3, state);
    }
    expect(state.ease).toBeGreaterThanOrEqual(1.3);
  });

  it('ease factor increases with perfect score (quality 5)', () => {
    const result = sm2(5, DEFAULT_STATE);
    expect(result.ease).toBeGreaterThan(DEFAULT_STATE.ease);
  });

  it('ease factor with quality 4 stays approximately the same', () => {
    const result = sm2(4, DEFAULT_STATE);
    // quality=4: delta = 0.1 - (5-4)*(0.08 + 1*0.02) = 0.1 - 0.1 = 0
    expect(result.ease).toBeCloseTo(DEFAULT_STATE.ease, 5);
  });
});

describe('sm2 — nextReview date', () => {
  it('new card correct review: nextReview is tomorrow', () => {
    const result = sm2(4, DEFAULT_STATE, FIXED_DATE);
    expect(result.nextReview).toBe(expectedDate(1));
  });

  it('second correct review: nextReview is 6 days from now', () => {
    const afterFirst = sm2(4, DEFAULT_STATE, FIXED_DATE);
    const result = sm2(4, afterFirst, FIXED_DATE);
    expect(result.nextReview).toBe(expectedDate(6));
  });

  it('incorrect answer: nextReview is tomorrow', () => {
    const result = sm2(1, { ease: 2.5, interval: 20, repetitions: 5 }, FIXED_DATE);
    expect(result.nextReview).toBe(expectedDate(1));
  });

  it('nextReview is a valid YYYY-MM-DD string', () => {
    const result = sm2(4, DEFAULT_STATE, FIXED_DATE);
    expect(result.nextReview).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('third review nextReview matches computed interval', () => {
    const afterFirst = sm2(4, DEFAULT_STATE, FIXED_DATE);
    const afterSecond = sm2(4, afterFirst, FIXED_DATE);
    const result = sm2(4, afterSecond, FIXED_DATE);
    expect(result.nextReview).toBe(expectedDate(result.interval));
  });
});

describe('ratingToQuality', () => {
  it('again → 1', () => expect(ratingToQuality('again')).toBe(1));
  it('hard → 2', () => expect(ratingToQuality('hard')).toBe(2));
  it('good → 4', () => expect(ratingToQuality('good')).toBe(4));
  it('easy → 5', () => expect(ratingToQuality('easy')).toBe(5));
});

describe('sm2 — edge cases', () => {
  it('quality exactly 3 is treated as correct', () => {
    const result = sm2(3, DEFAULT_STATE);
    expect(result.repetitions).toBe(1);
  });

  it('long streak then failure resets properly', () => {
    let state: SM2State = DEFAULT_STATE;
    for (let i = 0; i < 5; i++) state = sm2(5, state);
    const highInterval = state.interval;
    expect(highInterval).toBeGreaterThan(6);

    const reset = sm2(1, state);
    expect(reset.repetitions).toBe(0);
    expect(reset.interval).toBe(1);
  });

  it('result contains all required fields', () => {
    const result = sm2(4, DEFAULT_STATE);
    expect(result).toHaveProperty('ease');
    expect(result).toHaveProperty('interval');
    expect(result).toHaveProperty('repetitions');
    expect(result).toHaveProperty('nextReview');
  });
});
