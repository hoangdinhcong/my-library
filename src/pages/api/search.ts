import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BM25Search } from '../../lib/search';
import { checkRateLimit } from '@/lib/rate-limit';

export const prerender = false;

export const GET: APIRoute = async ({ url, request }) => {
  const rateLimitError = checkRateLimit(request);
  if (rateLimitError) return rateLimitError;

  const query = url.searchParams.get('q') ?? '';
  const limit = parseInt(url.searchParams.get('limit') ?? '20');

  if (!query.trim()) {
    return new Response(JSON.stringify([]), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const topics = await getCollection('topics');
  const search = new BM25Search();

  search.index(
    topics.map((t) => ({
      id: t.id,
      title: t.data.title,
      domain: t.data.domain,
      tags: t.data.tags,
    })),
  );

  const results = search.search(query, isNaN(limit) ? 20 : limit);

  return new Response(JSON.stringify(results), {
    headers: { 'Content-Type': 'application/json' },
  });
};
