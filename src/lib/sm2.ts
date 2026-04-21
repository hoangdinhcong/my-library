export interface SM2State {
  ease: number;
  interval: number;
  repetitions: number;
}

export interface SM2Result extends SM2State {
  nextReview: string; // YYYY-MM-DD
}

function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(days: number, from: Date = new Date()): string {
  const date = new Date(from);
  date.setUTCDate(date.getUTCDate() + days);
  return toISODate(date);
}

export function sm2(quality: number, state: SM2State, today?: Date): SM2Result {
  const { ease, interval, repetitions } = state;

  if (quality >= 3) {
    // Correct response
    let newRepetitions = repetitions + 1;
    let newInterval: number;

    if (newRepetitions === 1) {
      newInterval = 1;
    } else if (newRepetitions === 2) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * ease);
    }

    const newEase = Math.max(
      1.3,
      ease + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)
    );

    return {
      ease: newEase,
      interval: newInterval,
      repetitions: newRepetitions,
      nextReview: addDays(newInterval, today),
    };
  } else {
    // Incorrect response — reset, ease stays the same
    return {
      ease,
      interval: 1,
      repetitions: 0,
      nextReview: addDays(1, today),
    };
  }
}

export function ratingToQuality(rating: 'again' | 'hard' | 'good' | 'easy'): number {
  switch (rating) {
    case 'again': return 1;
    case 'hard':  return 2;
    case 'good':  return 4;
    case 'easy':  return 5;
  }
}
