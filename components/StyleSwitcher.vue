<script setup lang="ts">
import type { ResultStyle } from './api'

defineProps<{ modelValue: ResultStyle }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: ResultStyle): void }>()

const opts: { key: ResultStyle; label: string }[] = [
  { key: 'vitepress', label: '🪶 VitePress' },
  { key: 'lxgw', label: 'LXGW' },
  { key: 'apple', label: '🍎 Apple' },
]
</script>

<template>
  <div class="style-switcher">
    <button
      v-for="o in opts"
      :key="o.key"
      type="button"
      :class="{ active: modelValue === o.key }"
      @click="emit('update:modelValue', o.key)"
    >
      {{ o.label }}
    </button>
  </div>
</template>
