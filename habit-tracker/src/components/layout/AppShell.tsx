import { useState } from "react";
import { PanelLeftOpen, PanelLeftClose, Flame } from "lucide-react";
import { MonthPicker } from "../shared/MonthPicker";
import { ViewToggle } from "../shared/ViewToggle";
import { Sidebar } from "./Sidebar";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(135deg, #f0fdfa 0%, #f8fafc 50%, #faf5ff 100%)" }}>
      {/* Header */}
      <header className="sticky top-0 z-40" style={{ background: "linear-gradient(90deg, #0f766e 0%, #0d9488 40%, #7c3aed 100%)", boxShadow: "0 4px 24px 0 rgba(13,148,136,0.18)" }}>
        <div className="flex items-center gap-4 px-5 py-3">
          {/* Toggle sidebar */}
          <button
            onClick={() => setSidebarOpen((o) => !o)}
            className="text-teal-100 hover:text-white transition-colors"
            aria-label={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
          >
            {sidebarOpen ? (
              <PanelLeftClose className="w-5 h-5" />
            ) : (
              <PanelLeftOpen className="w-5 h-5" />
            )}
          </button>

          {/* Logo / title */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.18)" }}>
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold text-white leading-none">Habit Tracker</h1>
              <p className="text-xs text-teal-200 leading-none mt-0.5">Monthly Progress</p>
            </div>
          </div>

          <div className="flex-1" />

          {/* Month picker, view toggle & sign out */}
          <div className="flex items-center gap-3">
            <MonthPicker />
            <ViewToggle />

          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className={`transition-all duration-300 overflow-hidden flex-shrink-0 ${
            sidebarOpen ? "w-72" : "w-0"
          }`}
        >
          {sidebarOpen && <Sidebar />}
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-auto p-5">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppShell;
