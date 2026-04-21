import type { APIRoute } from 'astro';
import { streamText } from 'ai';
import { getModel } from '@/lib/ai';
import { requireAuth } from '@/lib/auth';
import { checkCsrf } from '@/lib/csrf';
import { checkRateLimit } from '@/lib/rate-limit';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  const authError = requireAuth(context);
  if (authError) return authError;

  const { request } = context;

  const csrfError = checkCsrf(request);
  if (csrfError) return csrfError;

  const rateLimitError = checkRateLimit(request);
  if (rateLimitError) return rateLimitError;

  const { topicSlug, topicTitle, style, language, focusConcepts, provider } =
    await request.json();

  const model = await getModel(provider ?? 'openai');

  const stylePrompts: Record<string, string> = {
    'fantasy-allegory': 'a fantasy allegory with magical metaphors',
    'sci-fi-adventure': 'a science fiction adventure story',
    'historical-parable': 'a historical parable set in an ancient civilization',
    'bedtime-story': 'a gentle bedtime story suitable for reading to children',
  };

  const styleDesc = stylePrompts[style] ?? 'an engaging narrative';
  const lang = language === 'vi' ? 'Vietnamese' : 'English';

  const prompt = `Write ${styleDesc} in ${lang} that teaches the concepts of "${topicTitle}".

The story should:
- Be 800-1200 words
- Embed these technical concepts as narrative metaphors: ${(focusConcepts ?? []).join(', ')}
- Each concept should map to a character, place, or event in the story
- The story should be engaging and memorable
- End with a brief "Concepts in this story" section mapping story elements to real concepts

Topic: ${topicTitle}
Style: ${style}
Language: ${lang}`;

  const result = streamText({
    model,
    prompt,
  });

  return result.toTextStreamResponse();
};
