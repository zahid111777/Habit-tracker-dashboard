import type { DayStatus } from "../../types";
import type { ReactElement } from "react";

type CalendarDayProps = {
  day: number | null;
  status: DayStatus;
  onClick?: () => void;
};

const statusDot: Record<DayStatus, ReactElement | null> = {
  complete: (
    <div
      className="w-3 h-3 rounded-full mx-auto mt-1 shadow-sm"
      style={{ background: "linear-gradient(135deg, #22c55e, #0d9488)" }}
      title="All habits done"
    />
  ),
  partial: (
    <div
      className="w-3 h-3 rounded-full mx-auto mt-1 border-2 border-yellow-400"
      style={{ background: "linear-gradient(to right, #facc15 50%, transparent 50%)" }}
      title="Some habits done"
    />
  ),
  none: (
    <div className="w-3 h-3 rounded-full border-2 border-slate-200 mx-auto mt-1 bg-white" title="No habits done" />
  ),
  future: null,
};

export function CalendarDay({ day, status, onClick }: CalendarDayProps) {
  if (day === null) {
    return <div className="min-h-[64px] rounded-xl bg-slate-50/60" aria-hidden="true" />;
  }

  const isClickable = status !== "future";
  const isComplete = status === "complete";

  return (
    <div
      onClick={isClickable ? onClick : undefined}
      className={`min-h-[64px] rounded-xl flex flex-col items-center justify-start pt-2 px-1 transition-all duration-150 select-none
        ${isClickable ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5" : "cursor-default opacity-50"}
        ${isComplete ? "ring-2 ring-green-300" : "border border-slate-100"}
      `}
      style={isComplete ? { background: "linear-gradient(135deg, #f0fdf4, #f0fdfa)" } : { background: "#fff" }}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={(e) => { if (isClickable && (e.key === "Enter" || e.key === " ")) onClick?.(); }}
      aria-label={`Day ${day}`}
    >
      <span className={`text-sm font-bold leading-none ${isComplete ? "text-teal-700" : "text-slate-700"}`}>
        {day}
      </span>
      {statusDot[status]}
    </div>
  );
}

export default CalendarDay;
