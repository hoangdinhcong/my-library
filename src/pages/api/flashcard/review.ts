export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '@/lib/db';
import { sm2, ratingToQuality } from '@/lib/sm2';
import { requireAuth } from '@/lib/auth';
import { checkCsrf } from '@/lib/csrf';
import { checkRateLimit } from '@/lib/rate-limit';

export const POST: APIRoute = async (context) => {
  const authError = requireAuth(context);
  if (authError) return authError;

  const { request } = context;

  const csrfError = checkCsrf(request);
  if (csrfError) return csrfError;

  const rateLimitError = checkRateLimit(request);
  if (rateLimitError) return rateLimitError;

  try {
    const body = await request.json();
    const { topicSlug, cardNumber, rating } = body as {
      topicSlug: string;
      cardNumber: number;
      rating: 'again' | 'hard' | 'good' | 'easy';
    };

    if (!topicSlug || cardNumber == null || !rating) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: topicSlug, cardNumber, rating' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const sql = getDb();

    // Get current card state from flashcard_progress table
    const rows = await sql`
      SELECT ease, interval, repetitions, next_review
      FROM flashcard_progress
      WHERE topic_slug = ${topicSlug} AND card_number = ${cardNumber}
    `;

    // Use existing state or defaults if card hasn't been reviewed yet
    const currentState = rows.length > 0
      ? {
          ease: Number(rows[0].ease),
          interval: Number(rows[0].interval),
          repetitions: Number(rows[0].repetitions),
        }
      : { ease: 2.5, interval: 1, repetitions: 0 };

    const quality = ratingToQuality(rating);
    const result = sm2(quality, currentState);

    // Upsert new state back to DB
    await sql`
      INSERT INTO flashcard_progress (topic_slug, card_number, ease, interval, repetitions, next_review, last_quality)
      VALUES (${topicSlug}, ${cardNumber}, ${result.ease}, ${result.interval}, ${result.repetitions}, ${result.nextReview}, ${quality})
      ON CONFLICT (topic_slug, card_number)
      DO UPDATE SET
        ease = EXCLUDED.ease,
        interval = EXCLUDED.interval,
        repetitions = EXCLUDED.repetitions,
        next_review = EXCLUDED.next_review,
        last_quality = EXCLUDED.last_quality,
        updated_at = NOW()
    `;

    // Log study session (one card reviewed, accuracy based on quality >= 3 = pass)
    await sql`
      INSERT INTO study_sessions (session_type, topic_slug, cards_reviewed, accuracy)
      VALUES ('review', ${topicSlug}, 1, ${quality >= 3 ? 1.0 : 0.0})
    `;

    return new Response(
      JSON.stringify({
        topicSlug,
        cardNumber,
        ease: result.ease,
        interval: result.interval,
        repetitions: result.repetitions,
        nextReview: result.nextReview,
        lastQuality: quality,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[POST /api/flashcard/review]', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
