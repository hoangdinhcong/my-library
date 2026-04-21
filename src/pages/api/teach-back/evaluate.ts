import type { APIRoute } from 'astro';
import { generateText, Output } from 'ai';
import { z } from 'zod';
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

  const { concept, explanation, referenceAnswer, provider } = await request.json();

  if (!explanation || explanation.length < 10) {
    return new Response(JSON.stringify({ error: 'Explanation too short' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const model = await getModel(provider ?? 'openai');

    const { output } = await generateText({
      model,
      output: Output.object({
        schema: z.object({
          score: z.number().min(0).max(10),
          covered: z.array(z.string()),
          missed: z.array(z.string()),
          feedback: z.string(),
        }),
      }),
      prompt: `You are evaluating a student's explanation of "${concept}".

Reference answer (what they should cover):
${referenceAnswer}

Student's explanation:
${explanation}

Evaluate the explanation:
1. Score from 0-10 (10 = covers everything accurately)
2. List key concepts they covered well
3. List key concepts they missed or got wrong
4. Give brief constructive feedback (2-3 sentences)

Be encouraging but honest.`,
    });

    return new Response(
      JSON.stringify({
        ...output,
        maxScore: 10,
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'AI evaluation failed';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
