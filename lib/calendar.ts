/** Utilidades puras del selector de fechas de VIAJA. */
export interface CalendarMonth { year: number; month: number }

export function shiftCalendarMonth({ year, month }: CalendarMonth, offset: number): CalendarMonth {
  const shifted = new Date(year, month + offset, 1);
  return { year: shifted.getFullYear(), month: shifted.getMonth() };
}

export function isPreviousMonthDisabled({ year, month }: CalendarMonth, now: Date = new Date()): boolean {
  return year * 12 + month <= now.getFullYear() * 12 + now.getMonth();
}

export function isCalendarDateInPast(year: number, month: number, day: number, now: Date = new Date()): boolean {
  return new Date(year, month, day).getTime() <
    new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}
