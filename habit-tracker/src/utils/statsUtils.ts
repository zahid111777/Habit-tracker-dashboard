import type { Habit, MonthLog, HabitStats, DayStatus } from "../types";
import { getDaysInMonth } from "./dateUtils";

/**
 * Returns how many days in the month have elapsed (including today)
 * relative to the current date. If the month is in the past, returns
 * total days. If in the future, returns 0.
 */
function getEligibleDays(year: number, month: number): number {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // 1-indexed
  const currentDay = now.getDate();
  const totalDays = getDaysInMonth(year, month);

  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return totalDays;
  }
  if (year === currentYear && month === currentMonth) {
    return currentDay;
  }
  // future month
  return 0;
}

/**
 * Calculates per-habit stats for a given month.
 * month is 1-indexed.
 */
export function calcHabitStats(
  habit: Habit,
  log: MonthLog,
  year: number,
  month: number
): HabitStats {
  const completedDays: number[] =
    log?.[year]?.[month]?.[habit.id] ?? [];
  const completed = completedDays.length;
  const eligible = getEligibleDays(year, month);
  const goal = habit.goal;
  const progressPct = goal > 0 ? Math.min(100, (completed / goal) * 100) : 0;
  const successRate = eligible > 0 ? (completed / eligible) * 100 : 0;

  return { habitId: habit.id, completed, eligible, goal, progressPct, successRate };
}

/**
 * Calculates overall success rate across all habits for a given month.
 * Rate = total completed days / total goal days * 100.
 */
export function calcOverallSuccessRate(
  habits: Habit[],
  log: MonthLog,
  year: number,
  month: number
): number {
  if (habits.length === 0) return 0;

  let totalCompleted = 0;
  let totalGoal = 0;

  for (const habit of habits) {
    const completed = (log?.[year]?.[month]?.[habit.id] ?? []).length;
    totalCompleted += completed;
    totalGoal += habit.goal > 0 ? habit.goal : 0;
  }

  if (totalGoal === 0) return 0;
  return Math.min(100, (totalCompleted / totalGoal) * 100);
}

/**
 * Returns DayStatus for a calendar day cell.
 * month is 1-indexed.
 */
export function getDayStatus(
  day: number,
  habits: Habit[],
  log: MonthLog,
  year: number,
  month: number
): DayStatus {
  if (habits.length === 0) return "none";

  const now = new Date();
  const cellDate = new Date(year, month - 1, day);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (cellDate > today) return "future";

  const completedCount = habits.filter((h) =>
    (log?.[year]?.[month]?.[h.id] ?? []).includes(day)
  ).length;

  if (completedCount === 0) return "none";
  if (completedCount === habits.length) return "complete";
  return "partial";
}

/**
 * Returns count of days where all habits were completed in the given month.
 */
export function countCompleteDays(
  habits: Habit[],
  log: MonthLog,
  year: number,
  month: number
): number {
  if (habits.length === 0) return 0;

  const totalDays = getDaysInMonth(year, month);
  let count = 0;

  for (let day = 1; day <= totalDays; day++) {
    const allDone = habits.every((h) =>
      (log?.[year]?.[month]?.[h.id] ?? []).includes(day)
    );
    if (allDone) count++;
  }

  return count;
}
