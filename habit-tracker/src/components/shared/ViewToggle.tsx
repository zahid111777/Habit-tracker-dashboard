import { LayoutGrid, CalendarDays } from "lucide-react";
import { useHabitContext } from "../../context/HabitContext";
import type { ViewType } from "../../types";

export function ViewToggle() {
  const { activeView, setActiveView } = useHabitContext();

  const btn = (view: ViewType, label: string, Icon: React.ElementType) => (
    <button
      onClick={() => setActiveView(view)}
      className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
        activeView === view
          ? "bg-white text-teal-700 shadow-sm"
          : "text-white/80 hover:bg-white/20"
      }`}
      aria-pressed={activeView === view}
    >
      <Icon className="w-4 h-4" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div
      className="flex items-center gap-1 rounded-xl p-1"
      style={{ background: "rgba(255,255,255,0.15)" }}
    >
      {btn("grid", "Grid", LayoutGrid)}
      {btn("calendar", "Calendar", CalendarDays)}
    </div>
  );
}

export default ViewToggle;
