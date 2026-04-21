export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '@/lib/db';
import { parseFlashcards } from '@/lib/flashcard-parser';
import type { DueCard, Flashcard } from '@/lib/flashcard-types';
import { requireAuth } from '@/lib/auth';
import { checkCsrf } from '@/lib/csrf';
import { checkRateLimit } from '@/lib/rate-limit';
import fs from 'node:fs';
import path from 'node:path';

const KB_ROOT = path.resolve('kb/topics');

/** Load and cache parsed flashcards per topic slug */
const cardCache = new Map<string, Flashcard[]>();

function getCardsForTopic(topicSlug: string): Flashcard[] {
  if (cardCache.has(topicSlug)) return cardCache.get(topicSlug)!;

  const filePath = path.join(KB_ROOT, topicSlug, 'flashcards.md');
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const cards = parseFlashcards(raw);
    cardCache.set(topicSlug, cards);
    return cards;
  } catch {
    return [];
  }
}

export const GET: APIRoute = async (context) => {
  const authError = requireAuth(context);
  if (authError) return authError;

  const { url, request } = context;

  const rateLimitError = checkRateLimit(request);
  if (rateLimitError) return rateLimitError;

  try {
    const interleaved = url.searchParams.get('interleaved') === 'true';

    const sql = getDb();

    const rows = await sql`
      SELECT
        topic_slug,
        card_number,
        ease,
        interval,
        repetitions,
        next_review,
        last_quality
      FROM flashcard_progress
      WHERE next_review <= CURRENT_DATE
      ORDER BY next_review ASC
    `;

    let cards: DueCard[] = rows
      .map((row) => {
        const topicSlug = row.topic_slug as string;
        const cardNumber = Number(row.card_number);
        const topicCards = getCardsForTopic(topicSlug);
        const content = topicCards.find(c => c.cardNumber === cardNumber);

        if (!content) return null;

        const due: DueCard = {
          topicSlug,
          cardNumber,
          ease: Number(row.ease),
          interval: Number(row.interval),
          repetitions: Number(row.repetitions),
          nextReview: row.next_review as string,
          lastQuality: row.last_quality != null ? Number(row.last_quality) : null,
          type: content.type,
          question: content.question,
          answer: content.answer,
        };

        // Add type-specific fields
        if (content.type === 'multiple-choice') {
          due.options = content.options;
          due.correct = content.correct;
        } else if (content.type === 'true-false') {
          due.correct = content.correct;
        } else if (content.type === 'fill-blank') {
          due.blanks = content.blanks;
        } else if (content.type === 'matching') {
          due.pairs = content.pairs;
        }

        return due;
      })
      .filter((c): c is DueCard => c !== null);

    if (interleaved) {
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
    }

    return new Response(JSON.stringify(cards), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[GET /api/flashcard/due]', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
