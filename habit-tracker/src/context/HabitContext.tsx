import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import type { Habit, MonthLog, ViewType } from "../types";
import { getCurrentYearMonth } from "../utils/dateUtils";
import { SEED_HABITS, buildSeedLog } from "../utils/seedData";

// ── Storage keys ────────────────────────────────────────────
const HABITS_KEY = "habit-tracker-habits";
const LOG_KEY = "habit-tracker-log";
const VIEW_KEY = "habit-tracker-view";

// ── Auto-assigned habit colors ───────────────────────────────
export const HABIT_COLORS = [
  "#F87171", "#FB923C", "#FBBF24", "#4ADE80", "#34D399",
  "#22D3EE", "#60A5FA", "#A78BFA", "#F472B6", "#E879F9",
];

// ── State shape ──────────────────────────────────────────────
type State = {
  habits: Habit[];
  log: MonthLog;
  activeYear: number;
  activeMonth: number;
  activeView: ViewType;
};

// ── Actions ──────────────────────────────────────────────────
type Action =
  | { type: "ADD_HABIT"; payload: Habit }
  | { type: "UPDATE_HABIT"; payload: { id: string; updates: Partial<Habit> } }
  | { type: "DELETE_HABIT"; payload: string }
  | { type: "REORDER_HABITS"; payload: Habit[] }
  | { type: "TOGGLE_DAY"; payload: { habitId: string; day: number } }
  | { type: "SET_ACTIVE_MONTH"; payload: { year: number; month: number } }
  | { type: "SET_ACTIVE_VIEW"; payload: ViewType };

// ── localStorage helpers ─────────────────────────────────────
function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

// ── Reducer ──────────────────────────────────────────────────
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_HABIT":
      return { ...state, habits: [...state.habits, action.payload] };

    case "UPDATE_HABIT":
      return {
        ...state,
        habits: state.habits.map((h) =>
          h.id === action.payload.id ? { ...h, ...action.payload.updates } : h
        ),
      };

    case "DELETE_HABIT": {
      const id = action.payload;
      const habits = state.habits.filter((h) => h.id !== id);
      // Remove log entries for this habit
      const log: MonthLog = {};
      for (const year of Object.keys(state.log)) {
        const y = Number(year);
        log[y] = {};
        for (const month of Object.keys(state.log[y])) {
          const m = Number(month);
          const monthData = { ...state.log[y][m] };
          delete monthData[id];
          log[y][m] = monthData;
        }
      }
      return { ...state, habits, log };
    }

    case "REORDER_HABITS":
      return { ...state, habits: action.payload };

    case "TOGGLE_DAY": {
      const { habitId, day } = action.payload;
      const { activeYear: year, activeMonth: month } = state;
      const yearLog = state.log[year] ?? {};
      const monthLog = yearLog[month] ?? {};
      const days = monthLog[habitId] ?? [];
      const newDays = days.includes(day)
        ? days.filter((d) => d !== day)
        : [...days, day];
      const newLog: MonthLog = {
        ...state.log,
        [year]: {
          ...yearLog,
          [month]: {
            ...monthLog,
            [habitId]: newDays,
          },
        },
      };
      return { ...state, log: newLog };
    }

    case "SET_ACTIVE_MONTH":
      return {
        ...state,
        activeYear: action.payload.year,
        activeMonth: action.payload.month,
      };

    case "SET_ACTIVE_VIEW":
      return { ...state, activeView: action.payload };

    default:
      return state;
  }
}

// ── Context value type ────────────────────────────────────────
type HabitContextValue = {
  habits: Habit[];
  log: MonthLog;
  activeYear: number;
  activeMonth: number;
  activeView: ViewType;
  addHabit: (name: string, color: string) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  reorderHabits: (newOrder: Habit[]) => void;
  toggleDay: (habitId: string, day: number) => void;
  setActiveMonth: (year: number, month: number) => void;
  setActiveView: (view: ViewType) => void;
};

// ── Context creation ─────────────────────────────────────────
const HabitContext = createContext<HabitContextValue | null>(null);

// ── Provider ─────────────────────────────────────────────────
export function HabitContextProvider({ children }: { children: React.ReactNode }) {
  const { year: currentYear, month: currentMonth } = getCurrentYearMonth();

  const [state, dispatch] = useReducer(reducer, undefined, () => {
    const storedHabits = readLS<Habit[]>(HABITS_KEY, []);
    const storedLog    = readLS<MonthLog>(LOG_KEY, {});
    const isFirstLoad  = storedHabits.length === 0;

    return {
      habits:      isFirstLoad ? SEED_HABITS : storedHabits,
      log:         isFirstLoad ? buildSeedLog(currentYear, currentMonth) : storedLog,
      activeYear:  currentYear,
      activeMonth: currentMonth,
      activeView:  readLS<ViewType>(VIEW_KEY, "grid"),
    };
  });

  // Sync to localStorage whenever state changes
  useEffect(() => {
    writeLS(HABITS_KEY, state.habits);
  }, [state.habits]);

  useEffect(() => {
    writeLS(LOG_KEY, state.log);
  }, [state.log]);

  useEffect(() => {
    writeLS(VIEW_KEY, state.activeView);
  }, [state.activeView]);

  const addHabit = useCallback((name: string, color: string) => {
    const habit: Habit = {
      id: crypto.randomUUID(),
      name,
      goal: 0,
      color,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: "ADD_HABIT", payload: habit });
  }, []);

  const updateHabit = useCallback((id: string, updates: Partial<Habit>) => {
    dispatch({ type: "UPDATE_HABIT", payload: { id, updates } });
  }, []);

  const deleteHabit = useCallback((id: string) => {
    dispatch({ type: "DELETE_HABIT", payload: id });
  }, []);

  const reorderHabits = useCallback((newOrder: Habit[]) => {
    dispatch({ type: "REORDER_HABITS", payload: newOrder });
  }, []);

  const toggleDay = useCallback((habitId: string, day: number) => {
    dispatch({ type: "TOGGLE_DAY", payload: { habitId, day } });
  }, []);

  const setActiveMonth = useCallback((year: number, month: number) => {
    dispatch({ type: "SET_ACTIVE_MONTH", payload: { year, month } });
  }, []);

  const setActiveView = useCallback((view: ViewType) => {
    dispatch({ type: "SET_ACTIVE_VIEW", payload: view });
  }, []);

  const value: HabitContextValue = {
    ...state,
    addHabit,
    updateHabit,
    deleteHabit,
    reorderHabits,
    toggleDay,
    setActiveMonth,
    setActiveView,
  };

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>;
}

// ── Hook ──────────────────────────────────────────────────────
export function useHabitContext(): HabitContextValue {
  const ctx = useContext(HabitContext);
  if (!ctx) throw new Error("useHabitContext must be used within HabitContextProvider");
  return ctx;
}

export default HabitContext;
