export type FlashcardType = 'recall' | 'multiple-choice' | 'true-false' | 'fill-blank' | 'matching';

export interface FlashcardBase {
  cardNumber: number;
  type: FlashcardType;
  question: string;
  answer: string;
}

export interface FlashcardRecall extends FlashcardBase {
  type: 'recall';
}

export interface FlashcardMC extends FlashcardBase {
  type: 'multiple-choice';
  options: string[];
  correct: number; // 1-based index
}

export interface FlashcardTF extends FlashcardBase {
  type: 'true-false';
  correct: boolean;
}

export interface FlashcardFillBlank extends FlashcardBase {
  type: 'fill-blank';
  blanks: string[];
}

export interface FlashcardMatching extends FlashcardBase {
  type: 'matching';
  pairs: [string, string][];
}

export type Flashcard = FlashcardRecall | FlashcardMC | FlashcardTF | FlashcardFillBlank | FlashcardMatching;

/** Card data returned by GET /api/flashcard/due (content + SM-2 state) */
export interface DueCard {
  topicSlug: string;
  cardNumber: number;
  ease: number;
  interval: number;
  repetitions: number;
  nextReview: string;
  lastQuality: number | null;
  // Content
  type: FlashcardType;
  question: string;
  answer: string;
  options?: string[];
  correct?: number | boolean;
  blanks?: string[];
  pairs?: [string, string][];
}
