import type { Habit, MonthLog } from "../types";

// Fixed IDs so the log references work correctly
export const SEED_HABIT_IDS = {
  stretch:   "seed-habit-01",
  walk:      "seed-habit-02",
  read:      "seed-habit-03",
  meditate:  "seed-habit-04",
  water:     "seed-habit-05",
  sleep:     "seed-habit-06",
};

export const SEED_HABITS: Habit[] = [
  { id: SEED_HABIT_IDS.stretch,  name: "Stretch / Yoga",       goal: 20, color: "#F87171", createdAt: "2026-01-01T00:00:00.000Z" },
  { id: SEED_HABIT_IDS.walk,     name: "Walk 10k steps",        goal: 22, color: "#FB923C", createdAt: "2026-01-01T00:00:00.000Z" },
  { id: SEED_HABIT_IDS.read,     name: "Read a chapter",        goal: 15, color: "#FBBF24", createdAt: "2026-01-01T00:00:00.000Z" },
  { id: SEED_HABIT_IDS.meditate, name: "Meditate 10 min",       goal: 18, color: "#4ADE80", createdAt: "2026-01-01T00:00:00.000Z" },
  { id: SEED_HABIT_IDS.water,    name: "Drink 8 glasses water", goal: 25, color: "#22D3EE", createdAt: "2026-01-01T00:00:00.000Z" },
  { id: SEED_HABIT_IDS.sleep,    name: "Sleep by 11pm",         goal: 20, color: "#A78BFA", createdAt: "2026-01-01T00:00:00.000Z" },
];

// Seed log data for May 2026 (current month)
export function buildSeedLog(year: number, month: number): MonthLog {
  const { stretch, walk, read, meditate, water, sleep } = SEED_HABIT_IDS;

  return {
    [year]: {
      [month]: {
        [stretch]:  [1,2,3,5,6,8,9,10,12,13,14,15,17,19,20,21,23,25,26,28],
        [walk]:     [1,3,4,5,7,8,10,11,12,14,15,16,17,18,20,21,22,24,25,26,27,28],
        [read]:     [2,3,5,6,8,10,11,13,15,16,18,20,22,24,26],
        [meditate]: [1,2,4,5,6,8,9,11,12,14,15,17,18,20,21,23,24,26],
        [water]:    [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],
        [sleep]:    [1,2,3,5,7,8,10,12,14,15,17,18,20,21,23,25,26,28,29,30],
      },
    },
  };
}
