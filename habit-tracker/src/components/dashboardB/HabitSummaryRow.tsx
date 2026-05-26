import type { Habit, MonthLog } from "../../types";
import { calcHabitStats } from "../../utils/statsUtils";

type HabitSummaryRowProps = {
  habit: Habit;
  index: number;
  log: MonthLog;
  year: number;
  month: number;
};

export function HabitSummaryRow({ habit, index, log, year, month }: HabitSummaryRowProps) {
  const stats = calcHabitStats(habit, log, year, month);
  const { completed, eligible } = stats;
  const pct = eligible > 0 ? Math.min(100, (completed / eligible) * 100) : 0;
  const pctColor = pct >= 75 ? "#0d9488" : pct >= 50 ? "#d97706" : "#ef4444";

  return (
    <div className="flex flex-col gap-1 py-2 border-b border-teal-50 last:border-0">
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ backgroundColor: habit.color }} />
        <span className="text-xs font-semibold text-slate-700 truncate flex-1">
          {index + 1} - {habit.name}
        </span>
        <span className="text-xs font-bold flex-shrink-0" style={{ color: pctColor }}>
          {pct.toFixed(0)}%
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2.5 rounded-sm overflow-hidden bg-slate-100 border border-slate-200">
          <div
            className="h-full progress-bar-fill"
            style={{ width: `${pct}%`, backgroundColor: habit.color }}
          />
        </div>
        <span className="text-[10px] text-slate-400 flex-shrink-0 w-12 text-right">
          ({completed}/{eligible})
        </span>
      </div>
    </div>
  );
}

export default HabitSummaryRow;