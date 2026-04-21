import type { APIContext } from 'astro';

/**
 * Auth strategy:
 * - Same-origin requests (browser frontend) → allowed (CSRF check handles cross-origin attacks)
 * - External/programmatic requests → require Bearer token via AUTH_TOKEN env var
 */
export function requireAuth(context: APIContext): Response | null {
  const { request } = context;

  // Same-origin browser requests: Origin or Referer matches Host
  if (isSameOrigin(request)) {
    return null;
  }

  // External requests: require Bearer token
  const authHeader = request.headers.get('Authorization');
  const token = import.meta.env.AUTH_TOKEN;

  if (!token) {
    console.error('AUTH_TOKEN environment variable is not set');
    return new Response(
      JSON.stringify({ error: 'Server misconfigured' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (!authHeader || !authHeader.startsWith('Bearer ') || authHeader.slice(7) !== token) {
    return new Response(
      JSON.stringify({ error: 'Unauthorized' }),
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    );
  }

  return null;
}

function isSameOrigin(request: Request): boolean {
  const host = request.headers.get('Host');
  if (!host) return false;

  const origin = request.headers.get('Origin');
  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  // Fallback: check Referer for non-CORS same-origin GET requests
  const referer = request.headers.get('Referer');
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }

  return false;
}
