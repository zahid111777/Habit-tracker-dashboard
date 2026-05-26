import {
  getDaysInMonth as dfnGetDaysInMonth,
  format,
  getDay,
  isLeapYear,
} from "date-fns";

/**
 * Returns the number of days in a given month/year.
 * month is 1-indexed (1 = January).
 */
export function getDaysInMonth(year: number, month: number): number {
  return dfnGetDaysInMonth(new Date(year, month - 1, 1));
}

/**
 * Returns weekday abbreviation ("Sun" | "Mon" | ...) for a given date.
 * month is 1-indexed.
 */
export function getWeekdayLabel(year: number, month: number, day: number): string {
  return format(new Date(year, month - 1, day), "EEE").slice(0, 1);
}

/**
 * Returns 0-indexed weekday of the 1st of the month (0=Sun, 6=Sat).
 * month is 1-indexed.
 */
export function getMonthStartWeekday(year: number, month: number): number {
  return getDay(new Date(year, month - 1, 1));
}

/**
 * Returns full month name, e.g. "July".
 * month is 1-indexed.
 */
export function getMonthName(year: number, month: number): string {
  return format(new Date(year, month - 1, 1), "MMMM");
}

/**
 * Returns formatted string like "Jul 1".
 * month is 1-indexed.
 */
export function formatMonthDay(year: number, month: number, day: number): string {
  return format(new Date(year, month - 1, day), "MMM d");
}

/**
 * Checks if a year is a leap year.
 */
export function checkLeapYear(year: number): boolean {
  return isLeapYear(new Date(year, 0, 1));
}

/**
 * Returns current year and month (1-indexed).
 */
export function getCurrentYearMonth(): { year: number; month: number } {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

/**
 * Returns full 3-letter weekday for a day column header.
 * month is 1-indexed.
 */
export function getFullWeekdayLabel(year: number, month: number, day: number): string {
  return format(new Date(year, month - 1, day), "EEE");
}
