import { useHabitContext } from "../context/HabitContext";
import type { MonthLog } from "../types";

/**
 * Convenience hook to read and write the monthly log from context.
 */
export function useMonthLog(): {
  log: MonthLog;
  activeYear: number;
  activeMonth: number;
  toggleDay: (habitId: string, day: number) => void;
} {
  const { log, activeYear, activeMonth, toggleDay } = useHabitContext();
  return { log, activeYear, activeMonth, toggleDay };
}

export default useMonthLog;
