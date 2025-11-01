<template>
  <div :class="$style.calendar">
    <div :class="$style.header">
      <button :class="$style.navArrow" @click="movePrev">🡠</button>

      <template v-if="viewMode === 'month'">
        <button :class="$style.navMonth" @click="switchView('year')">{{ localization.getMonth(viewDate) }}</button>
        <button :class="$style.navYear" @click="switchView('decade')">{{ localization.getYear(viewDate) }}</button>
      </template>

      <template v-if="viewMode === 'year'">
        <button :class="$style.navYear" @click="switchView('decade')">{{ localization.getYear(viewDate) }}</button>
      </template>

      <template v-if="viewMode === 'decade'">
        <span :class="$style.navDecade">{{ localization.getDecade(viewDate) }}</span>
      </template>

      <button :class="$style.navArrow" @click="moveNext">🡢</button>
    </div>

    <div v-if="viewMode === 'month'" :class="$style.monthView">
      <span v-for="weekday in localization.getWeekdays()" :class="$style.weekday">
        {{ weekday }}
      </span>

      <button
        v-for="date in days"
        :class="{
          [$style.btnDay]: true,
          [$style.selected]: date.isEqualByDate(selectedDate),
          [$style.current]: date.isEqualByDate(currentDate),
          [$style.outOfMonth]: date.month !== viewDate.month % 12,
        }"
        :key="`${date.year}-${date.month}-${date.day}`"
        @click="onDateSelected(date)"
      >
        {{ localization.getDay(date) }}
      </button>
    </div>

    <div v-if="viewMode === 'year'" :class="$style.yearView">
      <button
        v-for="date in months"
        :class="{
          [$style.btnMonth]: true,
          [$style.selected]: date.isEqualByMonth(selectedDate),
          [$style.current]: date.isEqualByMonth(currentDate),
        }"
        :key="`${date.year}-${date.month}-${date.day}`"
        @click="switchView('month', date)"
      >
        {{ localization.getShortMonth(date) }}
      </button>
    </div>

    <div v-if="viewMode === 'decade'" :class="$style.decadeView">
      <button
        v-for="date in years"
        :class="{
          [$style.btnYear]: true,
          [$style.selected]: date.isEqualByYear(selectedDate),
          [$style.current]: date.isEqualByYear(currentDate),
        }"
        :key="`${date.year}-${date.month}-${date.day}`"
        @click="switchView('year', date)"
      >
        {{ localization.getYear(date) }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, type PropType } from 'vue';
import { CalendarViewBuilder } from '../utils/calendar-view-builder';
import { CalendarLocalization } from '../utils/calendar-localization';
import { CalendarCustomDate } from '../utils/calendar-custom-date';
import { toDate } from '../utils/date';

type ViewMode = 'month' | 'year' | 'decade';

const emit = defineEmits<{ 'date-changed': [value: string] }>();

const props = defineProps({
  value: { type: String as PropType<string | null>, default: null },
  locale: { type: String, default: null },
});

const localization = new CalendarLocalization(props.locale);

const selectedDate = ref<CalendarCustomDate>(CalendarCustomDate.now());
const currentDate = ref<CalendarCustomDate>(CalendarCustomDate.now());
const viewDate = ref<CalendarCustomDate>(CalendarCustomDate.now());

const viewMode = ref<ViewMode>('month');

function switchView(mode: ViewMode, date?: CalendarCustomDate) {
  viewMode.value = mode;
  if (date) viewDate.value = date;
}

function movePrev() {
  viewDate.value = viewDate.value.substract(moveStep.value);
}

function moveNext() {
  viewDate.value = viewDate.value.add(moveStep.value);
}

const moveStep = computed(() => {
  const diff = { years: 0, months: 0 };

  if (viewMode.value === 'month') diff.months = 1;
  if (viewMode.value === 'year') diff.years = 1;
  if (viewMode.value === 'decade') diff.years = 10;

  return diff;
});

const days = computed(() => CalendarViewBuilder.create(localization).forMonth(viewDate.value).padLeft().padRight().extend({ weeks: 6 }).done());
const months = computed(() => CalendarViewBuilder.create(localization).forYear(viewDate.value).done());
const years = computed(() => CalendarViewBuilder.create(localization).forDecade(viewDate.value).done());

function onDateSelected(date: CalendarCustomDate) {
  emit('date-changed', date.format());
}

function setSelectedDate(value: string | null) {
  const date = toDate(value);
  if (!date) return;

  selectedDate.value = new CalendarCustomDate(date);
  viewDate.value = new CalendarCustomDate(date);
}

watch(() => props.value, setSelectedDate);
onMounted(() => setSelectedDate(props.value));
</script>

<style module lang="scss">
.calendar {
  display: inline-flex;
  flex-direction: column;

  background-color: white;
  padding: 0.5rem;
  border: 1px solid black;

  user-select: none;

  .header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 4px;

    .navArrow {
      display: flex;
      align-items: center;
      justify-content: center;

      background-color: transparent;
      padding: 0;
      border: 1px solid transparent;
      font-size: 1.4rem;

      &:hover {
        background-color: #bed6fe;
        border: 1px solid black;
      }
    }

    .navMonth,
    .navYear {
      background-color: transparent;
      border: 1px solid transparent;

      &:hover {
        background-color: #bed6fe;
        border: 1px solid black;
      }
    }

    .navDecade {
      font-size: 0.85rem;
      padding: 0 16px;
    }
  }

  .monthView {
    display: inline-grid;
    grid-template-columns: repeat(7, 1fr);
    justify-items: center;

    .weekday {
      height: 1.6rem;
      justify-self: center;
    }
  }

  .yearView {
    display: inline-grid;
    grid-template-columns: repeat(3, 1fr);
    justify-items: center;
  }

  .decadeView {
    display: inline-grid;
    grid-template-columns: repeat(2, 1fr);
    justify-items: center;
  }

  .btnDay {
    width: 1.7rem;
    font-size: 0.8rem;
    aspect-ratio: 1/1;
    border: none;
    background-color: transparent;
    padding: 0;

    &.outOfMonth {
      color: #767676;
    }
  }

  .btnMonth,
  .btnYear {
    padding: 0.2rem;
    border: 1px solid transparent;
    background-color: transparent;
  }

  .btnDay,
  .btnMonth,
  .btnYear {
    &:hover {
      background-color: #bed6fe;
      border: 1px solid black;
    }

    &.selected {
      background-color: #2876fc;
      color: #ffffff;
      border: 2px solid black;
    }

    &.current:not(.selected) {
      border: 1px solid black;
    }
  }
}
</style>
