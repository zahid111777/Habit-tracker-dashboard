import type { Habit, MonthLog } from "../../types";
import { HabitSummaryRow } from "./HabitSummaryRow";

type HabitSummaryListProps = {
  habits: Habit[];
  log: MonthLog;
  year: number;
  month: number;
};

export function HabitSummaryList({ habits, log, year, month }: HabitSummaryListProps) {
  return (
    <div className="flex flex-col overflow-y-auto flex-1">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
        Habit Summary
      </p>
      {habits.length === 0 ? (
        <p className="text-sm text-slate-400 italic">No habits to show</p>
      ) : (
        habits.map((habit, idx) => (
          <HabitSummaryRow
            key={habit.id}
            habit={habit}
            index={idx}
            log={log}
            year={year}
            month={month}
          />
        ))
      )}
    </div>
  );
}

export default HabitSummaryList;
