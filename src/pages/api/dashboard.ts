export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '@/lib/db';
import { getCollection } from 'astro:content';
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

    // Run all queries in parallel
    const [dueResult, totalResult, streakRows, recentTopics, heatmapRows, allTopics] =
      await Promise.all([
        sql`SELECT count(*)::int AS count FROM flashcard_progress WHERE next_review <= CURRENT_DATE`,
        sql`SELECT count(*)::int AS count FROM flashcard_progress`,
        sql`
          SELECT DISTINCT created_at::date AS day
          FROM study_sessions
          WHERE session_type = 'review'
          ORDER BY day DESC
        `,
        sql`
          SELECT
            fp.topic_slug,
            count(*) FILTER (WHERE fp.next_review <= CURRENT_DATE)::int AS due_cards,
            count(*)::int AS total_cards,
            round(avg(fp.ease)::numeric, 2) AS avg_ease,
            round(100.0 * count(*) FILTER (WHERE fp.repetitions >= 3) / count(*))::int AS mastery
          FROM flashcard_progress fp
          GROUP BY fp.topic_slug
          ORDER BY due_cards DESC
          LIMIT 5
        `,
        sql`
          SELECT
            created_at::date AS date,
            (sum(duration_sec) / 60)::int AS minutes
          FROM study_sessions
          WHERE created_at >= CURRENT_DATE - 84
          GROUP BY created_at::date
        `,
        getCollection('topics'),
      ]);

    // Build topic slug -> title/domain map
    const topicMap = new Map(
      allTopics.map(t => {
        const slug = t.id.replace(/\/(article|note)$/, '');
        return [slug, { title: t.data.title, domain: t.data.domain }];
      })
    );

    // Calculate streak
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (const row of streakRows) {
      const day = new Date(row.day);
      day.setHours(0, 0, 0, 0);
      const dayDiff = Math.round((today.getTime() - day.getTime()) / 86400000);
      if (dayDiff === streak) streak++;
      else break;
    }

    // Enrich recent topics with title/domain
    const recentWithMeta = recentTopics.map(r => ({
      slug: r.topic_slug as string,
      title: topicMap.get(r.topic_slug as string)?.title ?? (r.topic_slug as string),
      domain: topicMap.get(r.topic_slug as string)?.domain ?? 'unknown',
      mastery: Number(r.mastery) || 0,
      dueCards: Number(r.due_cards) || 0,
    }));

    const heatmapData = heatmapRows.map(r => ({
      date: String(r.date),
      minutes: Number(r.minutes) || 0,
    }));

    return new Response(
      JSON.stringify({
        dueCount: dueResult[0]?.count ?? 0,
        totalCards: totalResult[0]?.count ?? 0,
        streak,
        recentTopics: recentWithMeta,
        heatmapData,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[GET /api/dashboard]', err);
    // Graceful degradation — return zeros so the UI renders with empty state
    return new Response(
      JSON.stringify({
        dueCount: 0,
        totalCards: 0,
        streak: 0,
        recentTopics: [],
        heatmapData: [],
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
