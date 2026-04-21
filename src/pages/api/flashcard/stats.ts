export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { checkCsrf } from '@/lib/csrf';
import { checkRateLimit } from '@/lib/rate-limit';

export const GET: APIRoute = async (context) => {
  const authError = requireAuth(context);
  if (authError) return authError;

  const { request } = context;

  const rateLimitError = checkRateLimit(request);
  if (rateLimitError) return rateLimitError;

  try {
    const sql = getDb();

    // Total cards and due today
    const [totalsRow] = await sql`
      SELECT
        COUNT(*)::int AS total_cards,
        COUNT(*) FILTER (WHERE next_review <= CURRENT_DATE)::int AS due_today
      FROM flashcard_progress
    `;

    // Streak: consecutive days with at least 1 review session (ending today or yesterday)
    const streakRows = await sql`
      SELECT DISTINCT DATE(created_at)::text AS review_date
      FROM study_sessions
      WHERE session_type = 'review'
      ORDER BY review_date DESC
    `;

    let streak = 0;
    if (streakRows.length > 0) {
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);

      // Allow streak to include today or start from yesterday
      const firstDate = new Date(streakRows[0].review_date + 'T00:00:00Z');
      const dayDiff = Math.floor((today.getTime() - firstDate.getTime()) / 86400000);

      if (dayDiff <= 1) {
        // Start counting streak
        let expected = firstDate;
        for (const row of streakRows) {
          const rowDate = new Date(row.review_date + 'T00:00:00Z');
          if (rowDate.getTime() === expected.getTime()) {
            streak++;
            expected = new Date(expected.getTime() - 86400000);
          } else {
            break;
          }
        }
      }
    }

    // Per-topic stats
    const topicRows = await sql`
      SELECT
        topic_slug,
        COUNT(*)::int AS total_cards,
        COUNT(*) FILTER (WHERE next_review <= CURRENT_DATE)::int AS due_cards,
        ROUND(AVG(ease)::numeric, 2) AS avg_ease,
        ROUND(
          (COUNT(*) FILTER (WHERE repetitions >= 3) * 100.0 / NULLIF(COUNT(*), 0))::numeric,
          0
        )::int AS mastery
      FROM flashcard_progress
      GROUP BY topic_slug
      ORDER BY topic_slug
    `;

    const topicStats = topicRows.map((row) => ({
      topicSlug: row.topic_slug,
      totalCards: row.total_cards,
      dueCards: row.due_cards,
      avgEase: Number(row.avg_ease),
      mastery: row.mastery ?? 0,
    }));

    // Recent sessions (last 20)
    const sessionRows = await sql`
      SELECT
        topic_slug,
        session_type,
        cards_reviewed,
        accuracy,
        duration_sec,
        created_at
      FROM study_sessions
      ORDER BY created_at DESC
      LIMIT 20
    `;

    const recentSessions = sessionRows.map((row) => ({
      topicSlug: row.topic_slug,
      sessionType: row.session_type,
      cardsReviewed: Number(row.cards_reviewed),
      accuracy: row.accuracy !== null ? Number(row.accuracy) : null,
      durationSec: row.duration_sec !== null ? Number(row.duration_sec) : null,
      reviewedAt: row.created_at,
    }));

    return new Response(
      JSON.stringify({
        totalCards: totalsRow.total_cards,
        dueToday: totalsRow.due_today,
        streak,
        topicStats,
        recentSessions,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[GET /api/flashcard/stats]', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
