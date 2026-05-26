// ============================================================
// TypeScript types for the Monthly Habit Tracker
// ============================================================

export type ViewType = "grid" | "calendar";

export type Habit = {
  id: string;
  name: string;
  goal: number;
  color: string;
  createdAt: string;
};

export type MonthLog = {
  [year: number]: {
    [month: number]: {
      [habitId: string]: number[];
    };
  };
};

export type HabitStats = {
  habitId: string;
  completed: number;      // days completed so far
  eligible: number;       // days elapsed so far (or total days if month is past)
  goal: number;           // user-set monthly goal
  progressPct: number;    // completed / goal * 100, capped at 100
  successRate: number;    // completed / eligible * 100
};

export type DayStatus = "none" | "partial" | "complete" | "future";
