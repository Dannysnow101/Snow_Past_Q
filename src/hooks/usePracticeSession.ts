import { useState, useCallback, useEffect } from 'react';

import { Question } from '@/data/questionBank';
import { getAiExplainForQuestion } from '@/data/aiExplainCache';

export interface SessionState {
  questions: Question[];
  currentIndex: number;
  answers: Record<string, string>;
  markedForReview: Record<string, boolean>;
  showExplanation: boolean;
  ended: boolean;
  subject: string;
  year: string;
}

const STORAGE_KEY = 'pq-session';
const MAX_QUESTIONS = 50;

function safeGetLocalStorage() {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

function hasOfficialAnswerKey(q: Question) {
  const topic = (q.topic || '').toLowerCase();
  const explanation = (q.explanation || '').toLowerCase();

  if (topic.includes('answer key missing')) return false;
  if (explanation.includes('answer key not provided')) return false;

  return true;
}

function getEffectiveCorrectOptionId(q: Question) {
  if (hasOfficialAnswerKey(q)) return q.correctOptionId;

  // AI is optional (on hold), but keep it for later
  const ai = getAiExplainForQuestion(q);
  return ai?.suggestedOptionId ?? null;
}

function loadSession(): SessionState | null {
  const ls = safeGetLocalStorage();
  if (!ls) return null;

  try {
    const raw = ls.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as SessionState;
    if (!parsed || !Array.isArray(parsed.questions)) return null;

    return parsed;
  } catch {
    return null;
  }
}

function saveSession(s: SessionState) {
  const ls = safeGetLocalStorage();
  if (!ls) return;

  ls.setItem(STORAGE_KEY, JSON.stringify(s));
}

function uniqueSessionId(baseId: string, index: number) {
  const rand = Math.random().toString(36).slice(2, 7);
  return `${baseId}__slot_${index}__${rand}`;
}

function pickQuestions(questions: Question[], count: number) {
  if (questions.length === 0) return [];

  const safeCount = Math.min(Math.max(1, count), MAX_QUESTIONS);

  const shuffled = [...questions].sort(() => Math.random() - 0.5);

  if (safeCount <= shuffled.length) return shuffled.slice(0, safeCount);

  const result: Question[] = [...shuffled];

  while (result.length < safeCount) {
    const randomPick = questions[Math.floor(Math.random() * questions.length)];

    result.push({
      ...randomPick,
      id: uniqueSessionId(randomPick.id, result.length),
    });
  }

  return result.sort(() => Math.random() - 0.5);
}

export function usePracticeSession() {
  const [session, setSession] = useState<SessionState | null>(loadSession);

  useEffect(() => {
    if (session) saveSession(session);
  }, [session]);

  const startSession = useCallback((questions: Question[], subject: string, year: string, count: number) => {
    if (!questions.length) return;

    const safeCount = Math.min(Math.max(1, count), MAX_QUESTIONS);
    const selected = pickQuestions(questions, safeCount);

    const s: SessionState = {
      questions: selected,
      currentIndex: 0,
      answers: {},
      markedForReview: {},
      showExplanation: false,
      ended: false,
      subject,
      year,
    };

    setSession(s);
    saveSession(s);
  }, []);

  const answerQuestion = useCallback((questionId: string, optionId: string) => {
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.answers[questionId]) return prev;

      const q = prev.questions.find((x) => x.id === questionId);
      if (!q) {
        return {
          ...prev,
          answers: { ...prev.answers, [questionId]: optionId },
          showExplanation: true,
        };
      }

      const correct = getEffectiveCorrectOptionId(q);

      if (correct) {
        const isWrong = optionId !== correct;
        return {
          ...prev,
          answers: { ...prev.answers, [questionId]: optionId },
          showExplanation: isWrong,
        };
      }

      return {
        ...prev,
        answers: { ...prev.answers, [questionId]: optionId },
        showExplanation: true,
      };
    });
  }, []);

  const goTo = useCallback((index: number) => {
    setSession((prev) => {
      if (!prev) return prev;

      const safeIndex = Math.min(Math.max(0, index), prev.questions.length - 1);
      return { ...prev, currentIndex: safeIndex, showExplanation: false };
    });
  }, []);

  const next = useCallback(() => {
    setSession((prev) =>
      prev && prev.currentIndex < prev.questions.length - 1
        ? { ...prev, currentIndex: prev.currentIndex + 1, showExplanation: false }
        : prev
    );
  }, []);

  const back = useCallback(() => {
    setSession((prev) =>
      prev && prev.currentIndex > 0
        ? { ...prev, currentIndex: prev.currentIndex - 1, showExplanation: false }
        : prev
    );
  }, []);

  const toggleMark = useCallback((questionId: string) => {
    setSession((prev) =>
      prev
        ? {
            ...prev,
            markedForReview: { ...prev.markedForReview, [questionId]: !prev.markedForReview[questionId] },
          }
        : prev
    );
  }, []);

  const toggleExplanation = useCallback(() => {
    setSession((prev) => (prev ? { ...prev, showExplanation: !prev.showExplanation } : prev));
  }, []);

  const endSession = useCallback(() => {
    setSession((prev) => (prev ? { ...prev, ended: true } : prev));
  }, []);

  const resetSession = useCallback(() => {
    const ls = safeGetLocalStorage();
    ls?.removeItem(STORAGE_KEY);
    setSession(null);
  }, []);

  const stats = session
    ? (() => {
        const total = session.questions.length;
        const answered = Object.keys(session.answers).length;

        const gradable = session.questions.filter((q) => !!getEffectiveCorrectOptionId(q));
        const gradableAnswered = gradable.filter((q) => !!session.answers[q.id]).length;

        const correct = gradable.filter((q) => {
          const correctId = getEffectiveCorrectOptionId(q);
          return correctId ? session.answers[q.id] === correctId : false;
        }).length;

        const wrong = gradableAnswered - correct;
        const marked = Object.values(session.markedForReview).filter(Boolean).length;
        const accuracy = gradableAnswered > 0 ? Math.round((correct / gradableAnswered) * 100) : 0;

        return { total, answered, correct, wrong, marked, accuracy };
      })()
    : null;

  return {
    session,
    stats,
    startSession,
    answerQuestion,
    goTo,
    next,
    back,
    toggleMark,
    toggleExplanation,
    endSession,
    resetSession,
  };
}