import type { APIRoute } from 'astro';
import { getDb } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { checkCsrf } from '@/lib/csrf';
import { checkRateLimit } from '@/lib/rate-limit';

export const prerender = false;

const ALL_PROVIDERS = ['openai', 'anthropic', 'google'] as const;

export const GET: APIRoute = async (context) => {
  const authError = requireAuth(context);
  if (authError) return authError;

  const { request } = context;

  const rateLimitError = checkRateLimit(request);
  if (rateLimitError) return rateLimitError;

  try {
    const db = getDb();

    const rows = await db<{ provider: string }[]>`
      SELECT provider FROM api_keys WHERE provider = ANY(${ALL_PROVIDERS as unknown as string[]})
    `;

    const configuredSet = new Set(rows.map((r) => r.provider));

    const result = ALL_PROVIDERS.map((provider) => ({
      provider,
      configured: configuredSet.has(provider),
    }));

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('GET /api/settings/providers error:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
