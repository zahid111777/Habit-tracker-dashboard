import { useState, useRef, useEffect } from "react";
import { Check } from "lucide-react";
import type { Habit, MonthLog } from "../../types";
import { getDaysInMonth, getMonthStartWeekday } from "../../utils/dateUtils";
import { getDayStatus } from "../../utils/statsUtils";
import { useHabitContext } from "../../context/HabitContext";
import { CalendarDay } from "./CalendarDay";

type DayPopoverProps = {
  day: number;
  year: number;
  month: number;
  habits: Habit[];
  log: MonthLog;
  onClose: () => void;
};

function DayPopover({ day, year, month, habits, log, onClose }: DayPopoverProps) {
  const { toggleDay } = useHabitContext();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  const completedForDay = (habitId: string) =>
    (log?.[year]?.[month]?.[habitId] ?? []).includes(day);

  return (
    <div
      ref={ref}
      className="absolute top-full left-1/2 -translate-x-1/2 mt-1 z-50 bg-white rounded-xl shadow-xl border border-slate-200 p-3 w-56 animate-in"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
        Day {day} — Check-in
      </p>
      {habits.length === 0 ? (
        <p className="text-xs text-slate-400">No habits to track</p>
      ) : (
        <ul className="flex flex-col gap-1">
          {habits.map((habit) => {
            const done = completedForDay(habit.id);
            return (
              <li key={habit.id}>
                <button
                  onClick={() => toggleDay(habit.id, day)}
                  className={`w-full flex items-center gap-2 text-left px-2 py-1.5 rounded-lg text-sm transition-colors ${
                    done ? "bg-teal-50 text-teal-700" : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <span
                    className={`flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                      done ? "bg-teal-500 border-teal-500" : "border-slate-300"
                    }`}
                  >
                    {done && <Check className="w-2.5 h-2.5 text-white" />}
                  </span>
                  <span className="truncate">{habit.name}</span>
                  <span
                    className="ml-auto w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: habit.color }}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

type CalendarGridProps = {
  year: number;
  month: number;
  habits: Habit[];
  log: MonthLog;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarGrid({ year, month, habits, log }: CalendarGridProps) {
  const [openDay, setOpenDay] = useState<number | null>(null);

  const totalDays = getDaysInMonth(year, month);
  const startWeekday = getMonthStartWeekday(year, month);

  // Build grid cells: leading nulls + day numbers
  const cells: (number | null)[] = [
    ...Array(startWeekday).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div
      className="rounded-2xl p-4"
      style={{ background: "#fff", border: "1px solid #ccfbf1" }}
    >
      {/* Weekday headers — Template 03 dark teal */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="text-center text-xs font-bold uppercase tracking-wider py-1.5 rounded-sm"
            style={{ background: "#0d9488", color: "#ffffff" }}
          >
            {wd.slice(0, 1)}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="flex flex-col gap-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-1">
            {week.map((day, di) => {
              const status = day
                ? getDayStatus(day, habits, log, year, month)
                : "future";

              return (
                <div key={di} className="relative">
                  <CalendarDay
                    day={day}
                    status={status}
                    onClick={day ? () => setOpenDay(openDay === day ? null : day) : undefined}
                  />
                  {day && openDay === day && (
                    <DayPopover
                      day={day}
                      year={year}
                      month={month}
                      habits={habits}
                      log={log}
                      onClose={() => setOpenDay(null)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CalendarGrid;
