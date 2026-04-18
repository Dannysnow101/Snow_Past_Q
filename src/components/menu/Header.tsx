import { RotateCcw, StopCircle, BookOpen, Target, CheckCircle2, XCircle, Flag } from 'lucide-react';

interface HeaderProps {
  subject?: string;
  year?: number;
  stats?: {
    total: number;
    answered: number;
    correct: number;
    wrong: number;
    marked: number;
    accuracy: number;
  } | null;
  hasSession: boolean;
  onReset: () => void;
  onEnd: () => void;
  onToggleExplanation: () => void;
  showExplanation: boolean;
}

const Header = ({ subject, year, stats, hasSession, onReset, onEnd, onToggleExplanation, showExplanation }: HeaderProps) => {
  return (
    <header className="relative border-b border-border bg-card overflow-hidden">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-transparent animate-gradient opacity-60 pointer-events-none" />

      <div className="relative flex items-center justify-between px-6 py-4">
        {/* Left: Title */}
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Practice Mode</h2>
            {hasSession && subject && (
              <p className="text-sm text-muted-foreground">{subject} · {year}</p>
            )}
          </div>
        </div>

        {/* Center: Stats chips */}
        {hasSession && stats && (
          <div className="hidden md:flex items-center gap-2">
            <Chip icon={<Target className="w-3.5 h-3.5" />} label="Score" value={`${stats.correct}/${stats.total}`} />
            <Chip icon={<CheckCircle2 className="w-3.5 h-3.5 text-success" />} label="Correct" value={String(stats.correct)} />
            <Chip icon={<XCircle className="w-3.5 h-3.5 text-destructive" />} label="Wrong" value={String(stats.wrong)} />
            <Chip icon={<Flag className="w-3.5 h-3.5 text-warning" />} label="Flagged" value={String(stats.marked)} />
            <div className="px-3 py-1.5 rounded-md bg-primary/15 text-primary text-xs font-semibold">
              {stats.accuracy}%
            </div>
          </div>
        )}

        {/* Right: Actions */}
        {hasSession && (
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleExplanation}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium
                transition-all duration-200
                ${showExplanation
                  ? 'bg-primary/20 text-primary'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }
              `}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Explain
            </button>
            <button
              onClick={onEnd}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all duration-200"
            >
              <StopCircle className="w-3.5 h-3.5" />
              End
            </button>
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-destructive/15 text-destructive hover:bg-destructive/25 transition-all duration-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

function Chip({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-xs">
      {icon}
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  );
}

export default Header;
