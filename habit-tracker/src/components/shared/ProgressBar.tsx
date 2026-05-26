type ProgressBarProps = {
  completed: number;
  goal: number;
  color?: string;
  showLabel?: boolean;
};

export function ProgressBar({ completed, goal, color = "#0D9488", showLabel = true }: ProgressBarProps) {
  if (goal === 0) return null;

  const pct = Math.min(100, (completed / goal) * 100);

  return (
    <div className="flex items-center gap-2 w-full">
      <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
        <div
          className="h-full rounded-full progress-bar-fill"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-slate-500 whitespace-nowrap w-14 text-right">
          {completed}/{goal}
        </span>
      )}
    </div>
  );
}

export default ProgressBar;
