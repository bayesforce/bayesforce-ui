export type DateValue = Date | [Date | null, Date | null] | null;
export type CalendarEvent = { date: Date | string; title?: string; color?: string };
export const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
export function sameDay(a: Date | null | undefined, b: Date | null | undefined) {
  return !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
export function dayNumber(date: Date) { return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime(); }
export function dateKey(date: Date) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }
export function dateTimeLabel(date: Date, withTime = false) { return `${dateKey(date)}${withTime ? ` ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}` : ''}`; }
export function monthDays(year: number, month: number) {
  const lead = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  return [...Array<null>(lead).fill(null), ...Array.from({ length: count }, (_, index) => new Date(year, month, index + 1))];
}
export function initialCalendarDate(value: DateValue): Date {
  const date = Array.isArray(value) ? value[0] : value;
  return date instanceof Date && !Number.isNaN(date.getTime()) ? new Date(date.getFullYear(), date.getMonth(), 1) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
}
