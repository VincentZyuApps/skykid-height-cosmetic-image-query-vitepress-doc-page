<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { cosmeticIconUrl } from './api'

const props = defineProps<{
  slot: string
  id: string
  base: string
  size?: string
}>()

const failed = ref(false)
const loaded = ref(false)

watch(
  () => [props.slot, props.id, props.base, props.size],
  () => {
    failed.value = false
    loaded.value = false
  },
)

const src = computed(() => cosmeticIconUrl(props.slot, props.id, props.base, props.size || 'small'))
</script>

<template>
  <span
    class="outfit-logo"
    :class="{ 'is-loading': !loaded && !failed, 'is-loaded': loaded, 'is-failed': failed }"
  >
    <span v-if="!loaded && !failed" class="logo-loader" aria-hidden="true"></span>
    <img
      v-if="!failed"
      :key="src"
      :src="src"
      referrerpolicy="no-referrer"
      :alt="slot"
      loading="lazy"
      decoding="async"
      @load="loaded = true"
      @error="failed = true"
    />
    <span v-else class="logo-fallback" aria-hidden="true">✦</span>
  </span>
</template>
