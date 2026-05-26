import { getWeekdayLabel, getDaysInMonth } from "../../utils/dateUtils";

type GridHeaderProps = {
  year: number;
  month: number;
};

const HEADER_BG   = "#0D9488";
const HEADER_TEXT = "#ffffff";
const WEEKEND_BG  = "#0f766e";
const TODAY_BG    = "#fde68a";
const TODAY_TEXT  = "#92400e";
const DISABLED_BG = "#e2e8f0";

export function GridHeader({ year, month }: GridHeaderProps) {
  const totalDays = getDaysInMonth(year, month);

  const isWeekend = (day: number): boolean => {
    const wd = new Date(year, month - 1, day).getDay();
    return wd === 0 || wd === 6;
  };

  const isTodayFn = (day: number): boolean => {
    const n = new Date();
    return n.getFullYear() === year && n.getMonth() + 1 === month && n.getDate() === day;
  };

  return (
    <thead>
      <tr>
        <th
          className="min-w-[180px] px-3 py-2 text-left text-xs font-bold uppercase tracking-wider border border-teal-700 sticky left-0 z-10"
          style={{ backgroundColor: HEADER_BG, color: HEADER_TEXT }}
        >
          HABIT
        </th>
        <th
          className="w-14 px-1 py-2 text-center text-xs font-bold uppercase border border-teal-700"
          style={{ backgroundColor: HEADER_BG, color: HEADER_TEXT }}
        >
          GOAL
        </th>
        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
          const disabled = day > totalDays;
          const weekend  = !disabled && isWeekend(day);
          const today    = !disabled && isTodayFn(day);
          const bg    = disabled ? DISABLED_BG : today ? TODAY_BG : weekend ? WEEKEND_BG : HEADER_BG;
          const color = disabled ? "#94a3b8" : today ? TODAY_TEXT : HEADER_TEXT;
          return (
            <th
              key={day}
              className="w-8 text-center text-xs font-bold border border-teal-700 py-1"
              style={{ backgroundColor: bg, color }}
            >
              {disabled ? "" : day}
            </th>
          );
        })}
        <th
          className="min-w-[160px] px-3 py-2 text-center text-xs font-bold uppercase border border-teal-700"
          style={{ backgroundColor: HEADER_BG, color: HEADER_TEXT }}
        >
          PROGRESS
        </th>
      </tr>

      <tr>
        <th
          className="border border-teal-200 sticky left-0 z-10 py-0.5"
          style={{ backgroundColor: "#ccfbf1" }}
        />
        <th className="border border-teal-200" style={{ backgroundColor: "#ccfbf1" }} />
        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
          const disabled = day > totalDays;
          const label    = disabled ? "" : getWeekdayLabel(year, month, day);
          const weekend  = !disabled && isWeekend(day);
          const today    = !disabled && isTodayFn(day);
          return (
            <th
              key={day}
              className="w-8 text-center text-[10px] font-semibold border border-teal-200 py-0.5"
              style={{
                backgroundColor: disabled ? DISABLED_BG : today ? "#fef9c3" : weekend ? "#99f6e4" : "#ccfbf1",
                color: disabled ? "#94a3b8" : today ? TODAY_TEXT : "#0f766e",
              }}
            >
              {label}
            </th>
          );
        })}
        <th className="border border-teal-200" style={{ backgroundColor: "#ccfbf1" }} />
      </tr>
    </thead>
  );
}

export default GridHeader;
