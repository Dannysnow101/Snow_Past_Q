import { SessionState } from '@/hooks/usePracticeSession';

interface QuestionPaletteProps {
  session: SessionState;
  onGoTo: (index: number) => void;
}

const QuestionPalette = ({ session, onGoTo }: QuestionPaletteProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="text-sm font-semibold text-foreground mb-3">Question Map</h3>
      <div className="grid grid-cols-5 gap-2">
        {session.questions.map((q, i) => {
          const isCurrent = i === session.currentIndex;
          const answered = session.answers[q.id];
          const isCorrect = answered === q.correctOptionId;
          const isMarked = session.markedForReview[q.id];

          let classes = 'bg-secondary text-muted-foreground hover:bg-secondary/80';
          if (answered) {
            classes = isCorrect
              ? 'bg-success/20 text-success'
              : 'bg-destructive/20 text-destructive';
          }
          if (isMarked && !answered) {
            classes = 'bg-warning/20 text-warning';
          }
          if (isCurrent) {
            classes += ' ring-2 ring-primary glow-blue-sm';
          }

          return (
            <button
              key={q.id}
              onClick={() => onGoTo(i)}
              className={`
                w-full aspect-square flex items-center justify-center rounded-md text-xs font-semibold
                transition-all duration-200 ease-out hover:scale-105
                focus:outline-none focus:ring-2 focus:ring-primary/30
                ${classes}
              `}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 space-y-1.5">
        <LegendItem color="bg-secondary" label="Unanswered" />
        <LegendItem color="bg-success/20" label="Correct" />
        <LegendItem color="bg-destructive/20" label="Wrong" />
        <LegendItem color="bg-warning/20" label="Flagged" />
      </div>
    </div>
  );
};

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <div className={`w-3 h-3 rounded-sm ${color}`} />
      {label}
    </div>
  );
}

export default QuestionPalette;
