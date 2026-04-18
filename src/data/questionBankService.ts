import { Question, questionBank as seedQuestionBank } from '@/data/questionBank';

const CACHE_KEY = 'pq-question-bank-cache';
const CACHE_META_KEY = 'pq-question-bank-cache-meta';

function safeGetLocalStorage() {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

function isValidBank(data: unknown): data is Question[] {
  return Array.isArray(data) && data.every((q) => q && typeof q === 'object' && typeof (q as any).id === 'string');
}

export function getCachedQuestionBank(): Question[] | null {
  const ls = safeGetLocalStorage();
  if (!ls) return null;

  try {
    const raw = ls.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return isValidBank(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function setCachedQuestionBank(bank: Question[], source: string) {
  const ls = safeGetLocalStorage();
  if (!ls) return;

  try {
    ls.setItem(CACHE_KEY, JSON.stringify(bank));
    ls.setItem(
      CACHE_META_KEY,
      JSON.stringify({
        source,
        updatedAt: Date.now(),
        count: bank.length,
      })
    );
  } catch {
    // ignore quota errors
  }
}

async function fetchJson(url: string) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
  const data = await res.json();
  if (!isValidBank(data)) throw new Error(`Invalid question bank JSON from ${url}`);
  return data;
}

export async function fetchQuestionBank(): Promise<Question[]> {
  // 1) Local generated bank in /public
  try {
    const local = await fetchJson('/questionBank.json');

    setCachedQuestionBank(local, 'public:/questionBank.json');

    if (import.meta.env.DEV) {
      // Helps you confirm it loaded the big bank
      console.info(`[BrainBoostDeck] Loaded question bank from /questionBank.json (${local.length})`);
    }

    return local;
  } catch (e) {
    if (import.meta.env.DEV) {
      console.warn('[BrainBoostDeck] Failed to load /questionBank.json. Falling back...', e);
    }
  }

  // 2) Cached
  const cached = getCachedQuestionBank();
  if (cached) {
    if (import.meta.env.DEV) {
      console.info(`[BrainBoostDeck] Loaded question bank from cache (${cached.length})`);
    }
    return cached;
  }

  // 3) Seed fallback (small)
  if (import.meta.env.DEV) {
    console.info(`[BrainBoostDeck] Loaded question bank from seed fallback (${seedQuestionBank.length})`);
  }

  return seedQuestionBank;
}

export function clearQuestionBankCache() {
  const ls = safeGetLocalStorage();
  ls?.removeItem(CACHE_KEY);
  ls?.removeItem(CACHE_META_KEY);
}