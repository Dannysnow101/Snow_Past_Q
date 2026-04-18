import { useEffect, useMemo, useState } from 'react';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { BookOpen, Play, Trash2 } from 'lucide-react';

import { Question } from '@/data/questionBank';
import { clearQuestionBankCache, fetchQuestionBank, getCachedQuestionBank } from '@/data/questionBankService';
import { usePracticeSession } from '@/hooks/usePracticeSession';
import Header from '@/components/menu/Header';

import QuestionPalette from './QuestionPalette';
import QuestionCard from './QuestionCard';

const RANDOM_SUBJECT = '__random_subject__';
const RANDOM_YEAR = '__random_year__';
const MAX_QUESTIONS = 50;

const Practice = () => {
  const queryClient = useQueryClient();
  const cachedBank = useMemo(() => getCachedQuestionBank(), []);

  const { data: bank } = useQuery({
    queryKey: ['questionBank'],
    queryFn: fetchQuestionBank,
    placeholderData: cachedBank ?? undefined,
    staleTime: 1000 * 60 * 60 * 12,
    refetchOnWindowFocus: false,
  });

  const {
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
  } = usePracticeSession();

  const [selectedSubject, setSelectedSubject] = useState<string>(RANDOM_SUBJECT);
  const [selectedYear, setSelectedYear] = useState<string>(RANDOM_YEAR);
  const [questionCount, setQuestionCount] = useState(30);

  const [cacheStatus, setCacheStatus] = useState<string | null>(null);

  const subjectOptions = useMemo(() => {
    if (!bank) return [];
    return Array.from(new Set(bank.map((q) => q.subject)));
  }, [bank]);

  const yearOptionsAll = useMemo(() => {
    if (!bank) return [];
    const years = Array.from(new Set(bank.map((q) => q.year)));

    const parseStart = (range: string) => {
      const first = range.split('-')[0]?.trim();
      const n = Number(first);
      return Number.isFinite(n) ? n : 0;
    };

    return years.sort((a, b) => parseStart(b) - parseStart(a));
  }, [bank]);

  const yearOptionsForSubject = useMemo(() => {
    if (!bank) return [];
    if (selectedSubject === RANDOM_SUBJECT) return yearOptionsAll;

    const years = Array.from(new Set(bank.filter((q) => q.subject === selectedSubject).map((q) => q.year)));

    const parseStart = (range: string) => {
      const first = range.split('-')[0]?.trim();
      const n = Number(first);
      return Number.isFinite(n) ? n : 0;
    };

    return years.sort((a, b) => parseStart(b) - parseStart(a));
  }, [bank, selectedSubject, yearOptionsAll]);

  const availableQuestions = useMemo<Question[]>(() => {
    if (!bank) return [];

    const subjectIsRandom = selectedSubject === RANDOM_SUBJECT;
    const yearIsRandom = selectedYear === RANDOM_YEAR;

    if (subjectIsRandom && yearIsRandom) return bank;
    if (subjectIsRandom && !yearIsRandom) return bank.filter((q) => q.year === selectedYear);
    if (!subjectIsRandom && yearIsRandom) return bank.filter((q) => q.subject === selectedSubject);

    return bank.filter((q) => q.subject === selectedSubject && q.year === selectedYear);
  }, [bank, selectedSubject, selectedYear]);

  useEffect(() => {
    if (!bank) return;
    if (selectedYear === RANDOM_YEAR) return;
    if (selectedSubject === RANDOM_SUBJECT) return;

    if (!yearOptionsForSubject.includes(selectedYear)) {
      setSelectedYear(yearOptionsForSubject[0] ?? RANDOM_YEAR);
    }
  }, [bank, selectedSubject, selectedYear, yearOptionsForSubject]);

  const resolveRandom = (all: Question[]) => {
    if (!all.length) return null;

    const subjectIsRandom = selectedSubject === RANDOM_SUBJECT;
    const yearIsRandom = selectedYear === RANDOM_YEAR;

    if (!subjectIsRandom && !yearIsRandom) {
      return { subject: selectedSubject, year: selectedYear, questions: all };
    }

    const pick = all[Math.floor(Math.random() * all.length)];
    const finalSubject = subjectIsRandom ? pick.subject : selectedSubject;
    const finalYear = yearIsRandom ? pick.year : selectedYear;

    const finalQuestions = all.filter((q) => q.subject === finalSubject && q.year === finalYear);

    return { subject: finalSubject, year: finalYear, questions: finalQuestions };
  };

  const onClearCache = async () => {
    const ok = window.confirm(
      'Clear cached question bank + current session?\n\nUse this after updating your TXT and regenerating questionBank.json.\n\nThis will reload the latest question bank.'
    );
    if (!ok) return;

    try {
      setCacheStatus(null);

      // Clear question bank cache
      clearQuestionBankCache();

      // Clear session
      resetSession();

      // Reset React Query state so it fetches again
      queryClient.removeQueries({ queryKey: ['questionBank'] });
      await queryClient.invalidateQueries({ queryKey: ['questionBank'] });

      setCacheStatus('Cache cleared. Reloaded latest question bank.');
    } catch {
      setCacheStatus('Cache cleared, but reload failed. Refresh the page.');
    }
  };

  if (!bank) {
    return (
      <>
        <Header
          hasSession={false}
          onReset={() => {}}
          onEnd={() => {}}
          onToggleExplanation={() => {}}
          showExplanation={false}
          stats={null}
        />
        <SkeletonLoader />
      </>
    );
  }

  if (!session) {
    const uniqueAvailable = availableQuestions.length;
    const canStart = uniqueAvailable > 0;

    const clampedCount = Math.min(Math.max(1, Number.isFinite(questionCount) ? questionCount : 1), MAX_QUESTIONS);

    const onStart = () => {
      const resolved = resolveRandom(availableQuestions);
      if (!resolved) return;

      startSession(resolved.questions, resolved.subject, resolved.year, clampedCount);
    };

    return (
      <>
        <Header
          hasSession={false}
          onReset={() => {}}
          onEnd={() => {}}
          onToggleExplanation={() => {}}
          showExplanation={false}
          stats={null}
        />

        <div className='max-w-lg mx-auto py-12 px-4 animate-fade-in'>
          <div className='text-center mb-8'>
            <div className='inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/15 mb-4'>
              <BookOpen className='w-8 h-8 text-primary' />
            </div>
            <h2 className='text-2xl font-bold text-foreground mb-2'>Start Practice</h2>
            <p className='text-muted-foreground text-sm'>
              Choose a subject, session year range, and number of questions — or select Random.
            </p>
          </div>

          <div className='bg-card border border-border rounded-lg p-6 space-y-5'>
            <div>
              <label className='block text-sm font-medium text-foreground mb-2'>Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className='w-full bg-secondary border border-border text-foreground rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all duration-200'
              >
                <option value={RANDOM_SUBJECT}>Random (Any Subject)</option>
                {subjectOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className='block text-sm font-medium text-foreground mb-2'>Session Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className='w-full bg-secondary border border-border text-foreground rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all duration-200'
              >
                <option value={RANDOM_YEAR}>Random (Any Year)</option>
                {yearOptionsForSubject.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>

              <p className='mt-2 text-xs text-muted-foreground'>
                Unique questions available for this selection:{' '}
                <span className='text-foreground font-semibold'>{uniqueAvailable}</span>
              </p>
            </div>

            <div>
              <label className='block text-sm font-medium text-foreground mb-2'>
                Number of Questions
                <span className='text-muted-foreground font-normal'> (max {MAX_QUESTIONS})</span>
              </label>

              <input
                type='number'
                min={canStart ? 1 : 0}
                max={MAX_QUESTIONS}
                value={canStart ? clampedCount : 0}
                disabled={!canStart}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className='w-full bg-secondary border border-border text-foreground rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
              />

              {canStart && clampedCount > uniqueAvailable && uniqueAvailable > 0 && (
                <p className='mt-2 text-xs text-muted-foreground'>
                  Note: This paper has only {uniqueAvailable} unique questions. To reach {clampedCount}, some questions
                  will repeat.
                </p>
              )}
            </div>

            <button
              disabled={!canStart}
              onClick={onStart}
              className='w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-lg px-4 py-3 text-sm font-semibold hover:bg-primary/90 hover:shadow-[0_0_24px_rgba(59,130,246,0.25)] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200'
            >
              <Play className='w-4 h-4' />
              Start Practice
            </button>

            <div className='pt-2 border-t border-border'>
              <button
                onClick={onClearCache}
                className='w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-secondary/80 hover:shadow-[0_0_24px_rgba(59,130,246,0.10)] transition-all duration-200'
              >
                <Trash2 className='w-4 h-4' />
                Clear Cached Question Bank
              </button>

              <p className='mt-2 text-xs text-muted-foreground'>
                Use this after updating your TXT and re-running the build script, so the app loads the latest questions.
              </p>

              {cacheStatus && <p className='mt-2 text-xs text-success'>{cacheStatus}</p>}
            </div>

            {!canStart && <p className='text-xs text-destructive text-center'>No questions available for this selection.</p>}
          </div>
        </div>
      </>
    );
  }

  const currentQ = session.questions[session.currentIndex];

  return (
    <>
      <Header
        subject={session.subject}
        year={session.year}
        stats={stats}
        hasSession={true}
        onReset={resetSession}
        onEnd={endSession}
        onToggleExplanation={toggleExplanation}
        showExplanation={session.showExplanation}
      />

      <div className='flex gap-6 p-6 animate-fade-in'>
        <div className='hidden lg:block w-56 flex-shrink-0 space-y-3'>
          <QuestionPalette session={session} onGoTo={goTo} />

          <button
            onClick={onClearCache}
            className='w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground rounded-lg px-3 py-2 text-xs font-semibold hover:bg-secondary/80 transition-all duration-200'
            title='Clear cached question bank and reload latest bank'
          >
            <Trash2 className='w-4 h-4' />
            Clear Cache
          </button>

          {cacheStatus && <p className='text-xs text-success'>{cacheStatus}</p>}
        </div>

        <div className='flex-1 max-w-2xl'>
          <QuestionCard
            question={currentQ}
            index={session.currentIndex}
            total={session.questions.length}
            answer={session.answers[currentQ.id]}
            isMarked={!!session.markedForReview[currentQ.id]}
            showExplanation={session.showExplanation}
            onAnswer={(optId) => answerQuestion(currentQ.id, optId)}
            onToggleMark={() => toggleMark(currentQ.id)}
            onToggleExplanation={toggleExplanation}
            onNext={next}
            onBack={back}
            canNext={session.currentIndex < session.questions.length - 1}
            canBack={session.currentIndex > 0}
          />
        </div>
      </div>
    </>
  );
};

function SkeletonLoader() {
  return (
    <div className='flex gap-6 p-6'>
      <div className='hidden lg:block w-56 flex-shrink-0 space-y-3'>
        <div className='h-6 w-24 rounded shimmer' />
        <div className='grid grid-cols-5 gap-2'>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className='aspect-square rounded-md shimmer' />
          ))}
        </div>
      </div>

      <div className='flex-1 max-w-2xl space-y-4'>
        <div className='rounded-lg p-6 space-y-3'>
          <div className='h-4 w-32 rounded shimmer' />
          <div className='h-5 w-full rounded shimmer' />
          <div className='h-5 w-3/4 rounded shimmer' />
        </div>

        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className='h-14 rounded-lg shimmer' />
        ))}
      </div>
    </div>
  );
}

export default Practice;