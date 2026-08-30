import React from 'react';
import { Loader2, CheckCircle2, Sparkles } from 'lucide-react';

interface ProgressBarProps {
  progress: number;
  statusText?: string;
  stageName?: string;
  isComplete?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  statusText = 'Processing file...',
  stageName = 'Full-Stack Engine Active',
  isComplete = false,
}) => {
  return (
    <div className="w-full p-6 rounded-2xl glass-card border border-slate-200/90 dark:border-slate-800 shadow-lg space-y-4 animate-in fade-in zoom-in-95 duration-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isComplete
                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400'
                : 'bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
            }`}
          >
            {isComplete ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <Loader2 className="w-5 h-5 animate-spin" />
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {isComplete ? 'Operation Complete!' : statusText}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isComplete ? 'Ready for download' : stageName}
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-lg font-bold font-mono text-blue-600 dark:text-blue-400">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="relative h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 transition-all duration-300 relative overflow-hidden"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-500" /> High Precision Node/PDF Engine
        </span>
        <span>Secure In-Memory Sandbox</span>
      </div>
    </div>
  );
};
