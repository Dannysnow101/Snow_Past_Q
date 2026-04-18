import { useMutation } from '@tanstack/react-query';

import { Question } from '@/data/questionBank';
import { AiExplainResult, setAiExplainForQuestion } from '@/data/aiExplainCache';

type ExplainPayload = Pick<Question, 'id' | 'subject' | 'year' | 'text' | 'options'>;

const AI_ENDPOINT = import.meta.env.VITE_AI_EXPLAIN_URL || '/.netlify/functions/ai-explain';

function toNiceErrorMessage(raw: string) {
  try {
    const parsed = JSON.parse(raw);

    const msg =
      parsed?.error?.message ||
      parsed?.error ||
      parsed?.message ||
      raw;

    return typeof msg === 'string' ? msg : raw;
  } catch {
    return raw;
  }
}

async function requestAiExplain(question: ExplainPayload): Promise<AiExplainResult> {
  const response = await fetch(AI_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      subject: question.subject,
      year: question.year,
      text: question.text,
      options: question.options,
    }),
  });

  if (!response.ok) {
    const raw = await response.text().catch(() => '');
    throw new Error(toNiceErrorMessage(raw || `AI request failed (${response.status})`));
  }

  const data = (await response.json()) as AiExplainResult;

  if (!data?.suggestedOptionId || !data?.explanation) {
    throw new Error('AI response invalid. Missing suggestedOptionId or explanation.');
  }

  return data;
}

export function useAiExplain() {
  return useMutation({
    mutationFn: requestAiExplain,
    onSuccess: (result, question) => {
      setAiExplainForQuestion(question, result);
    },
  });
}