import { CalendarCustomDate } from './calendar-custom-date';
import { CalendarLocalization } from './calendar-localization';

export class CalendarViewBuilder {
  view!: CalendarCustomDate[];
  localization: CalendarLocalization;

  constructor(localization: CalendarLocalization) {
    this.localization = localization;
  }

  static create(localization: CalendarLocalization) {
    return new CalendarViewBuilder(localization);
  }

  forDecade(date: CalendarCustomDate) {
    const start = date.substract({ years: date.year % 10 });
    this.view = Array.from({ length: 10 }, (_, i) => start.add({ years: i }));

    return this;
  }

  forYear(date: CalendarCustomDate) {
    const start = date.substract({ months: date.month });
    this.view = Array.from({ length: 12 }, (_, i) => start.add({ months: i }));

    return this;
  }

  forMonth(date: CalendarCustomDate) {
    const firstDayOfMonth = date.firstDayOfMonth;
    const daysInMonth = date.daysInMonth;

    this.view = Array.from({ length: daysInMonth }, (_, i) => firstDayOfMonth.add({ days: i }));

    return this;
  }

  padLeft() {
    const [first] = this.view;
    this.view = [...Array.from({ length: (first!.dayOfWeek - this.localization.firstDayOfWeek + 7) % 7 }, (_, i) => first!.substract({ days: i + 1 })).reverse(), ...this.view];

    return this;
  }

  padRight() {
    const last = this.view.at(-1);
    this.view = [...this.view, ...Array.from({ length: (7 - last!.dayOfWeek + this.localization.firstDayOfWeek - 1) % 7 }, (_, i) => last!.add({ days: i + 1 }))];

    return this;
  }

  extend(options: { weeks: number }) {
    while (this.view.length < options.weeks * 7) {
      const last = this.view.at(-1);
      this.view = [...this.view, ...Array.from({ length: 7 }, (_, i) => last!.add({ days: i + 1 }))];
    }

    return this;
  }

  done() {
    return this.view;
  }
}
