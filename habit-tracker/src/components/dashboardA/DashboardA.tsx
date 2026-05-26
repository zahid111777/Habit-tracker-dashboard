import { Plus } from "lucide-react";
import { useHabitContext, HABIT_COLORS } from "../../context/HabitContext";
import { calcOverallSuccessRate } from "../../utils/statsUtils";
import { getDaysInMonth, getMonthName, formatMonthDay } from "../../utils/dateUtils";
import { GridHeader } from "./GridHeader";
import { HabitRow } from "./HabitRow";
import { SuccessRatePanel } from "./SuccessRatePanel";

export function DashboardA() {
  const { habits, log, activeYear: year, activeMonth: month, addHabit, deleteHabit } = useHabitContext();

  const totalDays = getDaysInMonth(year, month);
  const monthName = getMonthName(year, month);
  const startDate = formatMonthDay(year, month, 1);
  const endDate   = formatMonthDay(year, month, totalDays);
  const successRate = calcOverallSuccessRate(habits, log, year, month);

  const handleAddHabit = () => {
    const color = HABIT_COLORS[habits.length % HABIT_COLORS.length];
    addHabit(`Habit ${habits.length + 1}`, color);
  };

  return (
    <div className="flex flex-col gap-4">

      {/* -- Template 02 Header ---------------------------------- */}
      <div
        className="rounded-xl overflow-hidden border border-teal-200 shadow-sm"
        style={{ background: "#f0fdfa" }}
      >
        {/* Top info row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-5 py-4">
          {/* Metadata pills */}
          <div className="flex flex-wrap gap-3">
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

          {/* Success Rate panel */}
          <SuccessRatePanel rate={successRate} />
        </div>
      </div>

      {/* -- Grid or empty state --------------------------------- */}
      {habits.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-xl border border-teal-100">
          <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mb-4">
            <Plus className="w-8 h-8 text-teal-500" />
          </div>
          <p className="text-lg font-semibold text-slate-600 mb-2">No habits yet</p>
          <p className="text-sm text-slate-400 mb-6">Start tracking your progress by adding a habit</p>
          <button
            onClick={handleAddHabit}
            className="flex items-center gap-2 px-5 py-2.5 text-white text-sm font-semibold rounded-lg transition-colors hover:opacity-90"
            style={{ background: "linear-gradient(90deg,#0d9488,#7c3aed)" }}
          >
            <Plus className="w-4 h-4" />
            Add your first habit
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-teal-200 shadow-md">
          <table className="border-collapse" style={{ tableLayout: "fixed" }}>
            <GridHeader year={year} month={month} />
            <tbody>
              {habits.map((habit, idx) => (
                <HabitRow
                  key={habit.id}
                  habit={habit}
                  log={log}
                  year={year}
                  month={month}
                  rowIndex={idx}
                  onDelete={() => deleteHabit(habit.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* -- Add habit ------------------------------------------ */}
      {habits.length > 0 && habits.length < 15 && (
        <button
          onClick={handleAddHabit}
          className="self-start flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-600 border border-dashed border-teal-300 rounded-lg hover:bg-teal-50 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Habit
        </button>
      )}
    </div>
  );
}

export default DashboardA;
