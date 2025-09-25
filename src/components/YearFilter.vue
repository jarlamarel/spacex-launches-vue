<template>
  <div class="mb-6">
    <label for="year" class="block text-sm font-medium text-gray-700 mb-2">{{ $t('filterByYear') }}</label>
    <select
      id="year"
      v-model="selectedYear"
      @change="emitYearChange"
      class="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
    >
      <option value="">{{ $t('allYears') }}</option>
      <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  launches: Array<{ launch_year?: string | number }>
}>()

const emit = defineEmits<{
  (e: 'yearChange', year: string): void
}>()

const selectedYear = ref('')
const years = ref<string[]>([])

const generateYears = () => {
  const uniqueYears = Array.from(
    new Set(
      props.launches
        .map(l => l.launch_year?.toString())
        .filter((year): year is string => Boolean(year))
    )
  ).sort((a, b) => Number(b) - Number(a))
  years.value = uniqueYears
}

watch(() => props.launches, generateYears, { immediate: true })

const emitYearChange = () => {
  emit('yearChange', selectedYear.value)
}
</script> 