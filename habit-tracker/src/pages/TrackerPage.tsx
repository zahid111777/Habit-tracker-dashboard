import { useHabitContext } from "../context/HabitContext";
import { AppShell } from "../components/layout/AppShell";
import { DashboardA } from "../components/dashboardA/DashboardA";
import { DashboardB } from "../components/dashboardB/DashboardB";

export function TrackerPage() {
  const { activeView } = useHabitContext();

  return (
    <AppShell>
      <div
        key={activeView}
        className="transition-opacity duration-200 animate-in"
      >
        {activeView === "grid" ? <DashboardA /> : <DashboardB />}
      </div>
    </AppShell>
  );
}

export default TrackerPage;
