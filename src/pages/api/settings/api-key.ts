import type { APIRoute } from 'astro';
import { getDb } from '@/lib/db';
import { encrypt } from '@/lib/crypto';
import { requireAuth } from '@/lib/auth';
import { checkCsrf } from '@/lib/csrf';
import { checkRateLimit } from '@/lib/rate-limit';

export const prerender = false;

const VALID_PROVIDERS = ['openai', 'anthropic', 'google'] as const;
type Provider = typeof VALID_PROVIDERS[number];

function isValidProvider(value: unknown): value is Provider {
  return typeof value === 'string' && VALID_PROVIDERS.includes(value as Provider);
}

const KEY_PATTERNS: Record<Provider, { pattern: RegExp; description: string }> = {
  openai: {
    pattern: /^sk-.{20,}$/,
    description: 'OpenAI keys start with "sk-" and are at least 23 characters',
  },
  anthropic: {
    pattern: /^sk-ant-.{20,}$/,
    description: 'Anthropic keys start with "sk-ant-" and are at least 27 characters',
  },
  google: {
    pattern: /^AIza.{30,}$/,
    description: 'Google AI keys start with "AIza" and are at least 34 characters',
  },
};

function validateApiKeyFormat(provider: Provider, apiKey: string): string | null {
  const spec = KEY_PATTERNS[provider];
  if (!spec.pattern.test(apiKey)) {
    return spec.description;
  }
  if (apiKey.length > 256) {
    return 'API key exceeds maximum length';
  }
  return null;
}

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
    const { provider, apiKey } = body;

    if (!isValidProvider(provider)) {
      return new Response(
        JSON.stringify({ error: `Invalid provider. Must be one of: ${VALID_PROVIDERS.join(', ')}` }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!apiKey || typeof apiKey !== 'string' || apiKey.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'apiKey is required and must be a non-empty string' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const formatError = validateApiKeyFormat(provider, apiKey.trim());
    if (formatError) {
      return new Response(
        JSON.stringify({ error: `Invalid API key format: ${formatError}` }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const encryptedKey = encrypt(apiKey.trim());
    const db = getDb();

    await db`
      INSERT INTO api_keys (provider, encrypted_key, updated_at)
      VALUES (${provider}, ${encryptedKey}, NOW())
      ON CONFLICT (provider)
      DO UPDATE SET encrypted_key = EXCLUDED.encrypted_key, updated_at = NOW()
    `;

    return new Response(
      JSON.stringify({ success: true, provider }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('POST /api/settings/api-key error:', err instanceof Error ? err.message : 'Unknown error');
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const DELETE: APIRoute = async (context) => {
  const authError = requireAuth(context);
  if (authError) return authError;

  const { request } = context;

  const csrfError = checkCsrf(request);
  if (csrfError) return csrfError;

  const rateLimitError = checkRateLimit(request);
  if (rateLimitError) return rateLimitError;

  try {
    const body = await request.json();
    const { provider } = body;

    if (!isValidProvider(provider)) {
      return new Response(
        JSON.stringify({ error: `Invalid provider. Must be one of: ${VALID_PROVIDERS.join(', ')}` }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const db = getDb();

    await db`
      DELETE FROM api_keys WHERE provider = ${provider}
    `;

    return new Response(
      JSON.stringify({ success: true, provider }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('DELETE /api/settings/api-key error:', err instanceof Error ? err.message : 'Unknown error');
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
