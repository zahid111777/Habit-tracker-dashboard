import { useHabitContext } from "../context/HabitContext";
import type { Habit } from "../types";

/**
 * Convenience hook to read the habits array from context.
 */
export function useHabits(): Habit[] {
  const { habits } = useHabitContext();
  return habits;
}

export default useHabits;
