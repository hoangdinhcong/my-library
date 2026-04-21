import type { APIRoute } from 'astro';
import { checkRateLimit } from '@/lib/rate-limit';

export const prerender = false;

export const GET: APIRoute = async ({ url, request }) => {
  const rateLimitError = checkRateLimit(request);
  if (rateLimitError) return rateLimitError;

  const topicSlug = url.searchParams.get('topic');
  // For now, just return false — pre-generated stories will come from MDX files
  return new Response(JSON.stringify({ exists: false, topicSlug }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
