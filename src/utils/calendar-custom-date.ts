export class CalendarCustomDate {
  year: number;
  month: number;
  day: number;
  dayOfWeek: number;

  static now() {
    return new CalendarCustomDate();
  }

  constructor(date: Date = new Date()) {
    this.year = date.getFullYear();
    this.month = date.getMonth();
    this.day = date.getDate();
    this.dayOfWeek = date.getDay();
  }

  get daysInMonth(): number {
    return new Date(this.year, this.month + 1, 0).getDate();
  }

  get firstDayOfMonth(): CalendarCustomDate {
    return new CalendarCustomDate(new Date(this.year, this.month));
  }

  isEqualByDate(date: CalendarCustomDate) {
    return this.year === date.year && this.month === date.month && this.day === date.day && this.dayOfWeek === date.dayOfWeek;
  }

  isEqualByMonth(date: CalendarCustomDate) {
    return this.year === date.year && this.month === date.month;
  }

  isEqualByYear(date: CalendarCustomDate) {
    return this.year === date.year;
  }

  add(diff: { years?: number; months?: number; days?: number }): CalendarCustomDate {
    const result = {
      years: this.year + (diff.years ?? 0),
      month: this.month + (diff.months ?? 0),
      day: this.day + (diff.days ?? 0),
    };

    return new CalendarCustomDate(new Date(result.years, result.month, result.day));
  }

  substract(diff: { years?: number; months?: number; days?: number }): CalendarCustomDate {
    const result = {
      years: this.year - (diff.years ?? 0),
      month: this.month - (diff.months ?? 0),
      day: this.day - (diff.days ?? 0),
    };

    return new CalendarCustomDate(new Date(result.years, result.month, result.day));
  }

  toDate() {
    return new Date(this.year, this.month, this.day);
  }

  format() {
    const date = this.toDate();

    const formatters = {
      day: new Intl.DateTimeFormat(undefined, { day: '2-digit' }),
      month: new Intl.DateTimeFormat(undefined, { month: '2-digit' }),
      year: new Intl.DateTimeFormat(undefined, { year: 'numeric' }),
    };

    return `${formatters.year.format(date)}-${formatters.month.format(date)}-${formatters.day.format(date)}`;
  }
}
