<template>
  <div :class="$style.calendars">
    <div :class="$style.calendar">
      <h2 :class="$style.label">value: {{ date1 }}</h2>
      <h2 :class="$style.label">locale: null</h2>
      <br />
      <Calendar :value="date1" @date-changed="onDate1Changed" />
    </div>

    <div :class="$style.calendar">
      <h2 :class="$style.label">value: {{ date2 ? date2 : 'null' }}</h2>
      <h2 :class="$style.label">locale: null</h2>
      <br />
      <Calendar :value="date2" @date-changed="onDate2Changed" />
    </div>

    <div :class="$style.calendar">
      <h2 :class="$style.label">value: {{ date3 }}</h2>
      <h2 :class="$style.label">locale: en-US</h2>
      <br />
      <Calendar :value="date3" locale="en-US" @date-changed="onDate3Changed" />
    </div>

    <div :class="$style.calendar">
      <h2 :class="$style.label">value: {{ date4 }}</h2>
      <h2 :class="$style.label">locale: de-DE</h2>
      <br />
      <Calendar :value="date4" locale="de-DE" @date-changed="onDate4Changed" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import Calendar from './components/Calendar.vue';

const date1 = ref('2022-04-12');

function onDate1Changed(value: string) {
  date1.value = value;
}

const date2 = ref<string | null>(null);

function onDate2Changed(value: string) {
  date2.value = value;
}

const date3 = ref('2025-11-14');

function onDate3Changed(value: string) {
  date3.value = value;
}

const date4 = ref('2025-11-14');

function onDate4Changed(value: string) {
  date4.value = value;
}
</script>

<style module lang="scss">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: rgb(41, 41, 41);

  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calendars {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.calendar {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.label {
  color: white;
  text-align: center;
}
</style>
