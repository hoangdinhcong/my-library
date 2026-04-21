export function checkCsrf(request: Request): Response | null {
  const method = request.method;
  // Only check state-changing methods
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return null;
  }

  const origin = request.headers.get('Origin');
  const host = request.headers.get('Host');

  // In production, Origin header must match Host
  if (!origin) {
    return new Response(
      JSON.stringify({ error: 'Missing Origin header' }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const originUrl = new URL(origin);
    // Allow localhost for development
    if (originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1') {
      return null;
    }
    // In production, origin must match host
    if (host && originUrl.host !== host) {
      return new Response(
        JSON.stringify({ error: 'Origin mismatch' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid Origin header' }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  return null;
}
