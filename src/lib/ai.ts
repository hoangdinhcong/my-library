import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { getDb } from '@/lib/db';
import { decrypt } from '@/lib/crypto';

const VALID_PROVIDERS = ['openai', 'anthropic', 'google'] as const;
type Provider = (typeof VALID_PROVIDERS)[number];

function isValidProvider(value: unknown): value is Provider {
  return typeof value === 'string' && VALID_PROVIDERS.includes(value as Provider);
}

async function getApiKey(provider: Provider): Promise<string> {
  const db = getDb();
  const rows = await db<{ encrypted_key: string }[]>`
    SELECT encrypted_key FROM api_keys WHERE provider = ${provider} LIMIT 1
  `;
  if (!rows.length) {
    throw new Error(`No API key configured for provider: ${provider}`);
  }
  return decrypt(rows[0].encrypted_key);
}

/**
 * Returns an AI SDK model instance for the given provider.
 * Resolves BYOK keys from the database.
 *
 * @param provider - 'openai' | 'anthropic' | 'google'
 * @param modelId  - optional model override
 */
export async function getModel(provider: string, modelId?: string) {
  if (!isValidProvider(provider)) {
    throw new Error(`Invalid provider: ${provider}. Must be one of: ${VALID_PROVIDERS.join(', ')}`);
  }

  const apiKey = await getApiKey(provider);

  switch (provider) {
    case 'openai': {
      const client = createOpenAI({ apiKey });
      return client(modelId ?? 'gpt-4.1-mini');
    }
    case 'anthropic': {
      const client = createAnthropic({ apiKey });
      return client(modelId ?? 'claude-sonnet-4.6');
    }
    case 'google': {
      const client = createGoogleGenerativeAI({ apiKey });
      return client(modelId ?? 'gemini-2.5-flash');
    }
  }
}
