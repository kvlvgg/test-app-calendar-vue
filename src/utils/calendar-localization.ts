import { capitalize } from './formatters';

import { FIRST_DAY_OF_WEEK } from './constants';
import { CalendarCustomDate } from './calendar-custom-date';

export class CalendarLocalization {
  locale: keyof typeof FIRST_DAY_OF_WEEK;

  constructor(locale?: string) {
    this.locale = (locale ?? (navigator.languages && navigator.languages.length ? navigator.languages[0] : navigator.language)) as keyof typeof FIRST_DAY_OF_WEEK;
  }

  get firstDayOfWeek() {
    return FIRST_DAY_OF_WEEK[this.locale] ?? 0;
  }

  getDate(date: CalendarCustomDate) {
    const formatter = new Intl.DateTimeFormat(this.locale);
    return formatter.format(date.toDate());
  }

  getDay(date: CalendarCustomDate) {
    const formatter = new Intl.DateTimeFormat(this.locale, { day: 'numeric' });
    return formatter.format(date.toDate());
  }

  getWeekdays(format: 'short' | 'narrow' | 'long' = 'short'): string[] {
    const formatter = new Intl.DateTimeFormat(this.locale, { weekday: format });

    // В какой день начинается неделя (0 = вс, 1 = пн и т.д.)

    // 1970-01-04 — воскресенье
    const base = new Date(Date.UTC(1970, 0, 4));

    return Array.from({ length: 7 }, (_, i) => {
      const day = (this.firstDayOfWeek + i) % 7;
      const date = new Date(base);
      date.setUTCDate(base.getUTCDate() + day);
      return formatter.format(date);
    });
  }

  getMonth(date: CalendarCustomDate) {
    const formatter = new Intl.DateTimeFormat(this.locale, { month: 'long' });

    return capitalize(formatter.format(date.toDate()));
  }

  getShortMonth(date: CalendarCustomDate) {
    const formatter = new Intl.DateTimeFormat(this.locale, { month: 'short' });

    return formatter.format(date.toDate());
  }

  getYear(date: CalendarCustomDate) {
    const formatter = new Intl.DateTimeFormat(this.locale, { year: 'numeric' });

    return formatter.format(date.toDate());
  }

  getDecade(date: CalendarCustomDate) {
    const formatter = new Intl.DateTimeFormat(this.locale, { year: 'numeric' });

    const start = date.substract({ years: date.year % 10 });
    const end = start.add({ years: 9 });

    return `${formatter.format(start.toDate())}-${formatter.format(end.toDate())}`;
  }
}
