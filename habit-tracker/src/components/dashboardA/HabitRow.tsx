import { Trash2 } from "lucide-react";
import type { Habit, MonthLog } from "../../types";
import { getDaysInMonth } from "../../utils/dateUtils";
import { calcHabitStats } from "../../utils/statsUtils";
import { DayCell } from "./DayCell";
import { GoalInput } from "./GoalInput";
import { useHabitContext } from "../../context/HabitContext";

type HabitRowProps = {
  habit: Habit;
  log: MonthLog;
  year: number;
  month: number;
  rowIndex: number;
  onDelete: () => void;
};

export function HabitRow({ habit, log, year, month, rowIndex, onDelete }: HabitRowProps) {
  const { toggleDay } = useHabitContext();
  const totalDays = getDaysInMonth(year, month);
  const stats = calcHabitStats(habit, log, year, month);
  const completedDays: number[] = log?.[year]?.[month]?.[habit.id] ?? [];

  const isEven = rowIndex % 2 === 0;
  // Template 02: alternating white / very light teal
  const rowBg = isEven ? "#ffffff" : "#f0fdfa";

  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() + 1 === month;

  const isWeekend = (day: number) => {
    const wd = new Date(year, month - 1, day).getDay();
    return wd === 0 || wd === 6;
  };

  return (
    <tr className="group transition-colors" style={{ backgroundColor: rowBg }}>
      {/* Habit name cell with color strip — sticky */}
      <td
        className="sticky left-0 z-10 border border-teal-100 px-2 py-1.5"
        style={{ backgroundColor: rowBg }}
      >
        <div className="flex items-center gap-2 min-w-[180px]">
          <div
            className="w-2 self-stretch rounded-sm flex-shrink-0"
            style={{ backgroundColor: habit.color, minHeight: "20px" }}
          />
          <span
            className="text-sm font-medium text-slate-700 truncate flex-1"
            title={habit.name}
          >
            {habit.name}
          </span>
          <button
            onClick={onDelete}
            className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 hover:text-red-500 flex-shrink-0"
            title="Delete habit"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </td>

      {/* Goal input */}
      <td className="border border-teal-100 px-1 py-1 text-center">
        <GoalInput habitId={habit.id} goal={habit.goal} />
      </td>

      {/* Day cells 1–31 */}
      {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
        <DayCell
          key={day}
          day={day}
          isChecked={completedDays.includes(day)}
          isDisabled={day > totalDays}
          isToday={isCurrentMonth && today.getDate() === day}
          isWeekend={day <= totalDays && isWeekend(day)}
          color={habit.color}
          rowBg={rowBg}
          onToggle={() => toggleDay(habit.id, day)}
        />
      ))}

      {/* Progress — Template 02 style */}
      <td className="border border-teal-100 px-3 py-1.5 min-w-[160px]">
        {habit.goal > 0 ? (
          <div className="flex flex-col gap-1">
            {/* Bar */}
            <div className="flex items-center gap-1.5">
              <div className="flex-1 h-3 rounded-sm overflow-hidden bg-slate-100 border border-slate-200">
                <div
                  className="h-full progress-bar-fill"
                  style={{
                    width: `${stats.progressPct}%`,
                    backgroundColor: habit.color,
                  }}
                />
              </div>
              <span className="text-xs font-bold w-9 text-right" style={{ color: habit.color }}>
                {stats.progressPct.toFixed(0)}%
              </span>
            </div>
            {/* Count */}
            <span className="text-[10px] text-slate-400 text-right">
              {stats.completed} / {stats.goal} days
            </span>
          </div>
        ) : (
          <span className="text-xs text-slate-300 italic">No goal set</span>
        )}
      </td>
    </tr>
  );
}

export default HabitRow;
