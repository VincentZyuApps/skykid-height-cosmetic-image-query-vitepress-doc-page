<script setup lang="ts">
import { LINES, type Line } from './api'

const lines: Line[] = ['direct', 'cf', 'custom']
defineProps<{ modelValue: Line }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: Line): void }>()
</script>

<template>
  <div class="line-switch" role="group" aria-label="API 线路">
    <button
      v-for="line in lines"
      :key="line"
      type="button"
      :class="{ active: modelValue === line }"
      :aria-pressed="modelValue === line"
      @click="emit('update:modelValue', line)"
    >{{ LINES[line].label }}</button>
  </div>
</template>
