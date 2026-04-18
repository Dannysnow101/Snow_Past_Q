import { Question } from '@/data/questionBank';

export type OptionId = 'A' | 'B' | 'C' | 'D';

export interface AiExplainResult {
  suggestedOptionId: OptionId;
  explanation: string;
  confidence?: number; // 0..1
  model?: string;
  createdAt: number; // unix ms
}

const STORAGE_KEY = 'pq-ai-explain-cache-v1';

function safeGetLocalStorage() {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

export function getCanonicalQuestionId(questionId: string) {
  // remove the per-session clone suffix: "__slot_12__k3m9z"
  return questionId.replace(/__slot_\d+__\w+$/i, '');
}

function readCache(): Record<string, AiExplainResult> {
  const ls = safeGetLocalStorage();
  if (!ls) return {};

  try {
    const raw = ls.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, AiExplainResult>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeCache(cache: Record<string, AiExplainResult>) {
  const ls = safeGetLocalStorage();
  if (!ls) return;

  try {
    ls.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // ignore quota errors
  }
}

export function getAiExplainForQuestion(question: Pick<Question, 'id'>) {
  const cache = readCache();
  const key = getCanonicalQuestionId(question.id);
  return cache[key] ?? null;
}

export function setAiExplainForQuestion(
  question: Pick<Question, 'id'>,
  result: AiExplainResult
) {
  const cache = readCache();
  const key = getCanonicalQuestionId(question.id);

  cache[key] = result;
  writeCache(cache);
}