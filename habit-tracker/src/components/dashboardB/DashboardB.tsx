import { useHabitContext } from "../../context/HabitContext";
import { countCompleteDays } from "../../utils/statsUtils";
import { getMonthName, getDaysInMonth, formatMonthDay } from "../../utils/dateUtils";
import { CalendarGrid } from "./CalendarGrid";
import { HabitSummaryList } from "./HabitSummaryList";
import { LegendPanel } from "./LegendPanel";

export function DashboardB() {
  const { habits, log, activeYear: year, activeMonth: month } = useHabitContext();

  const totalDays = getDaysInMonth(year, month);
  const monthName = getMonthName(year, month);
  const startDate = formatMonthDay(year, month, 1);
  const endDate = formatMonthDay(year, month, totalDays);
  const completeDays = countCompleteDays(habits, log, year, month);

  return (
    <div className="flex flex-col gap-4">

      {/* Template 03 Header */}
      <div
        className="rounded-xl overflow-hidden border border-teal-200 shadow-sm"
        style={{ background: "#f0fdfa" }}
      >
        <div className="flex flex-wrap gap-3 px-5 py-4">
          {[
            { label: "YEAR",       value: String(year) },
            { label: "MONTH",      value: monthName },
            { label: "START DATE", value: startDate },
            { label: "END DATE",   value: endDate },
            { label: "TOTAL DAYS", value: String(totalDays) },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center px-3 py-1.5 rounded-lg border border-teal-200 bg-white shadow-sm min-w-[64px]"
            >
              <span className="text-[9px] font-bold uppercase tracking-widest text-teal-500">{label}</span>
              <span className="text-sm font-bold text-slate-800 mt-0.5">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main: Calendar + Right Panel */}
      <div className="flex flex-col lg:flex-row gap-4 items-start">

        {/* Calendar */}
        <div className="flex-1 min-w-0">
          <CalendarGrid year={year} month={month} habits={habits} log={log} />
        </div>

        {/* Right panel */}
        <div
          className="w-full lg:w-72 rounded-xl border border-teal-200 overflow-hidden"
          style={{ background: "#ffffff" }}
        >
          <div
            className="px-4 py-3 border-b border-teal-100"
            style={{ background: "#0d9488" }}
          >
            <p className="text-xs font-bold uppercase tracking-widest text-white">
              Habit Progress
            </p>
          </div>
          <div className="p-4 flex flex-col gap-2 max-h-[560px] overflow-y-auto">
            <HabitSummaryList habits={habits} log={log} year={year} month={month} />
          </div>
          <div className="border-t border-teal-100 px-4 py-3" style={{ background: "#f0fdfa" }}>
            <LegendPanel completeDaysCount={completeDays} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardB;