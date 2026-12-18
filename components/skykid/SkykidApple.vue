<script setup lang="ts">
import type { OfflineProfile } from '../../lib/offline/decoder'
import OutfitLogo from '../OutfitLogo.vue'

defineProps<{
  profile: OfflineProfile
  showLogos: boolean
  base: string
  names: Record<string, string>
}>()
</script>

<template>
  <div class="sk-apple">
    <div class="sk-apple-hero">
      <div class="sk-apple-height">
        <span>当前身高</span>
        <b>{{ profile.currentHeight.toFixed(5) }}</b>
      </div>
      <div class="sk-apple-metrics">
        <div>
          <span>体型值 s</span>
          <b>{{ profile.scale.toFixed(5) }}</b>
        </div>
        <div>
          <span>身高值 h</span>
          <b>{{ profile.heightValue.toFixed(5) }}</b>
        </div>
        <div>
          <span>最高身高</span>
          <b>{{ profile.maxHeight.toFixed(5) }}</b>
        </div>
        <div>
          <span>最矮身高</span>
          <b>{{ profile.minHeight.toFixed(5) }}</b>
        </div>
      </div>
    </div>

    <header class="sk-apple-head">
      <div class="sk-apple-headtext">
        <h3>装扮信息</h3>
        <p>已穿戴 {{ profile.wornCount }} / {{ profile.outfits.length }}</p>
      </div>
    </header>

    <div v-if="profile.outfits.length" class="sk-apple-outfits">
      <div v-for="item in profile.outfits" :key="item.slot" class="sk-apple-outfit">
        <OutfitLogo
          v-if="showLogos"
          :slot="item.slot"
          :id="item.id"
          :base="base"
          size="large"
        />
        <span class="sk-apple-dot" aria-hidden="true"></span>
        <div class="sk-apple-info">
          <div class="sk-apple-label">{{ item.label }}</div>
          <div v-if="item.empty || names[item.slot]" class="sk-apple-name">{{ item.empty ? '未穿戴' : names[item.slot] }}</div>
          <div class="sk-apple-id">ID {{ item.id }}</div>
        </div>
      </div>
    </div>
    <p v-else class="sk-empty">未在离线数据中找到装扮信息</p>
  </div>
</template>
