import { useEffect, useMemo, useState } from 'react';

import { Check, X, Flag, ChevronLeft, ChevronRight, Lightbulb, BookOpen, Sparkles } from 'lucide-react';

import { Question } from '@/data/questionBank';
import { getAiExplainForQuestion, getCanonicalQuestionId, AiExplainResult } from '@/data/aiExplainCache';
import { useAiExplain } from '@/hooks/useAiExplain';

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
  answer?: string;
  isMarked: boolean;
  showExplanation: boolean;
  onAnswer: (optionId: string) => void;
  onToggleMark: () => void;
  onToggleExplanation: () => void;
  onNext: () => void;
  onBack: () => void;
  canNext: boolean;
  canBack: boolean;
}

const autoRequested = new Set<string>();

function hasOfficialAnswerKey(q: Question) {
  const topic = (q.topic || '').toLowerCase();
  const explanation = (q.explanation || '').toLowerCase();

  if (topic.includes('answer key missing')) return false;
  if (explanation.includes('answer key not provided')) return false;

  return true;
}

const QuestionCard = ({
  question,
  index,
  total,
  answer,
  isMarked,
  showExplanation,
  onAnswer,
  onToggleMark,
  onToggleExplanation,
  onNext,
  onBack,
  canNext,
  canBack,
}: QuestionCardProps) => {
  const isAnswered = !!answer;

  const officialKey = useMemo(() => hasOfficialAnswerKey(question), [question]);
  const [ai, setAi] = useState<AiExplainResult | null>(() => getAiExplainForQuestion(question));
  const { mutate: generateAi, isPending: aiLoading, error: aiError } = useAiExplain();

  useEffect(() => {
    setAi(getAiExplainForQuestion(question));
  }, [question.id]);

  const canonicalId = useMemo(() => getCanonicalQuestionId(question.id), [question.id]);

  const effectiveCorrectOptionId = officialKey ? question.correctOptionId : ai?.suggestedOptionId ?? null;
  const canGrade = !!effectiveCorrectOptionId;
  const isCorrect = isAnswered && canGrade ? answer === effectiveCorrectOptionId : false;

  const runGenerateAi = () => {
    generateAi(
      {
        id: question.id,
        subject: question.subject,
        year: question.year,
        text: question.text,
        options: question.options,
      },
      {
        onSuccess: () => setAi(getAiExplainForQuestion(question)),
      }
    );
  };

  // Auto-generate AI only when there is no official explanation OR no official key
  useEffect(() => {
    if (!showExplanation) return;
    if (!isAnswered) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (ai?.suggestedOptionId) return;

    const needsAi = !officialKey || !question.explanation;
    if (!needsAi) return;

    if (autoRequested.has(canonicalId)) return;
    autoRequested.add(canonicalId);

    runGenerateAi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showExplanation, isAnswered, ai?.suggestedOptionId, officialKey, question.explanation, canonicalId]);

  return (
    <div className='space-y-4 animate-fade-in' key={question.id}>
      <div className='bg-card border border-border rounded-lg p-6'>
        <div className='flex items-start justify-between mb-4'>
          <div className='flex items-center gap-2 flex-wrap'>
            <span className='text-xs font-semibold text-primary bg-primary/15 px-2 py-1 rounded'>
              Q{index + 1}/{total}
            </span>
            <span className='text-xs text-muted-foreground bg-secondary px-2 py-1 rounded'>{question.subject}</span>
            <span className='text-xs text-muted-foreground bg-secondary px-2 py-1 rounded'>{question.year}</span>
            <span className='text-xs text-muted-foreground bg-secondary px-2 py-1 rounded'>{question.topic}</span>

            {!officialKey && (
              <span className='text-xs font-semibold text-warning bg-warning/15 px-2 py-1 rounded'>No official key</span>
            )}
          </div>

          <button
            onClick={onToggleMark}
            className={`
              p-2 rounded-md transition-all duration-200
              ${isMarked ? 'bg-warning/20 text-warning' : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80'}
            `}
            title='Mark for review'
          >
            <Flag className='w-4 h-4' />
          </button>
        </div>

        <p className='text-foreground text-base leading-relaxed'>{question.text}</p>
      </div>

      <div className='space-y-2'>
        {question.options.map((opt) => {
          const isChosen = answer === opt.id;
          const isCorrectOpt = canGrade ? opt.id === effectiveCorrectOptionId : false;

          let optClasses = `
            w-full flex items-center gap-4 p-4 rounded-lg border text-left
            transition-all duration-200 ease-out
          `;

          if (!isAnswered) {
            optClasses += `
              bg-card border-border text-foreground cursor-pointer
              hover:border-primary/40 hover:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] hover:scale-[1.01]
              focus:outline-none focus:ring-2 focus:ring-primary/30
            `;
          } else if (canGrade) {
            if (isCorrectOpt) optClasses += ' bg-success/10 border-success/40 text-success';
            else if (isChosen && !isCorrectOpt) optClasses += ' bg-destructive/10 border-destructive/40 text-destructive';
            else optClasses += ' bg-card border-border text-muted-foreground opacity-50';
          } else {
            if (isChosen) optClasses += ' bg-primary/10 border-primary/40 text-primary';
            else optClasses += ' bg-card border-border text-muted-foreground opacity-50';
          }

          const showCheck = isAnswered && canGrade && isCorrectOpt;
          const showX = isAnswered && canGrade && isChosen && !isCorrectOpt;

          return (
            <button key={opt.id} onClick={() => !isAnswered && onAnswer(opt.id)} disabled={isAnswered} className={optClasses}>
              <span
                className={`
                  flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold flex-shrink-0
                  ${!isAnswered ? 'bg-secondary text-foreground' : ''}
                  ${isAnswered && canGrade && isCorrectOpt ? 'bg-success/20 text-success' : ''}
                  ${isAnswered && canGrade && isChosen && !isCorrectOpt ? 'bg-destructive/20 text-destructive' : ''}
                  ${isAnswered && !canGrade && isChosen ? 'bg-primary/20 text-primary' : ''}
                  ${isAnswered && !canGrade && !isChosen ? 'bg-secondary text-muted-foreground' : ''}
                `}
              >
                {showCheck ? <Check className='w-4 h-4' /> : showX ? <X className='w-4 h-4' /> : opt.id}
              </span>

              <span className='text-sm'>{opt.text}</span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className='animate-fade-in'>
          <button onClick={onToggleExplanation} className='flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors duration-200 mb-2'>
            <BookOpen className='w-4 h-4' />
            {showExplanation ? 'Hide explanation' : 'Show explanation'}
          </button>

          {showExplanation && (
            <div className='bg-card border border-border rounded-lg p-5 space-y-4 animate-fade-in'>
              <div className='flex items-center gap-2'>
                <Lightbulb className='w-4 h-4 text-warning' />
                <span className='text-sm font-semibold text-foreground'>Explanation</span>
              </div>

              {canGrade ? (
                <>
                  {!isCorrect && (
                    <div className='text-sm space-y-1'>
                      <p className='text-destructive'>
                        You picked: <strong>{answer}</strong> — {question.options.find((o) => o.id === answer)?.text}
                      </p>

                      <p className='text-success'>
                        {officialKey ? 'Correct:' : 'AI suggests:'}{' '}
                        <strong>{effectiveCorrectOptionId}</strong> — {question.options.find((o) => o.id === effectiveCorrectOptionId)?.text}
                      </p>
                    </div>
                  )}

                  {isCorrect && <p className='text-sm text-success'>✓ You answered correctly!</p>}
                </>
              ) : (
                <div className='text-sm text-muted-foreground bg-secondary border border-border rounded-lg p-3'>
                  No official answer key for this question yet.
                </div>
              )}

              <p className='text-xs text-muted-foreground'>
                <strong>Topic:</strong> {question.topic}
              </p>

              {question.explanation ? (
                <p className='text-sm text-muted-foreground leading-relaxed'>{question.explanation}</p>
              ) : (
                <p className='text-sm text-muted-foreground leading-relaxed'>No official explanation available for this question.</p>
              )}

              <div className='border-t border-border pt-4 space-y-3'>
                <div className='flex items-center justify-between gap-3 flex-wrap'>
                  <div className='flex items-center gap-2'>
                    <Sparkles className='w-4 h-4 text-primary' />
                    <p className='text-sm font-semibold text-foreground'>AI Answer + Explanation</p>
                  </div>

                  <button
                    onClick={runGenerateAi}
                    disabled={aiLoading}
                    className='flex items-center gap-2 bg-primary text-primary-foreground rounded-lg px-4 py-2 text-sm font-semibold hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200'
                  >
                    {aiLoading ? 'Generating...' : 'Retry'}
                  </button>
                </div>

                {aiError && <p className='text-xs text-destructive'>{(aiError as Error).message}</p>}

                {ai?.suggestedOptionId ? (
                  <div className='bg-secondary border border-border rounded-lg p-4 space-y-2'>
                    <p className='text-sm text-foreground'>
                      <strong className='text-primary'>Suggested:</strong> {ai.suggestedOptionId}
                    </p>
                    <p className='text-sm text-muted-foreground leading-relaxed'>{ai.explanation}</p>
                  </div>
                ) : (
                  <p className='text-xs text-muted-foreground'>AI not available yet.</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      <div className='flex items-center justify-between'>
        <button
          onClick={onBack}
          disabled={!canBack}
          className='flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200'
        >
          <ChevronLeft className='w-4 h-4' />
          Previous
        </button>

        <button
          onClick={onNext}
          disabled={!canNext}
          className='flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200'
        >
          Next
          <ChevronRight className='w-4 h-4' />
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;