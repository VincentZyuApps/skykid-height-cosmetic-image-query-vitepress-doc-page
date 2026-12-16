<script setup lang="ts">
import type { Line } from '../api'
import type { OfflineProfile } from '../../lib/offline/decoder'
import OutfitLogo from '../OutfitLogo.vue'

defineProps<{
  profile: OfflineProfile
  showLogos: boolean
  line: Line
  names: Record<string, string>
}>()
</script>

<template>
  <div class="sk-lxgw">
    <div class="sk-lxgw-stats">
      <div class="sk-lxgw-stat main">
        <span class="sk-lxgw-stat-label">当前身高</span>
        <b>{{ profile.currentHeight.toFixed(5) }}</b>
      </div>
      <div class="sk-lxgw-stat">
        <span class="sk-lxgw-stat-label">体型值 s</span>
        <b>{{ profile.scale.toFixed(5) }}</b>
      </div>
      <div class="sk-lxgw-stat">
        <span class="sk-lxgw-stat-label">身高值 h</span>
        <b>{{ profile.heightValue.toFixed(5) }}</b>
      </div>
      <div class="sk-lxgw-stat">
        <span class="sk-lxgw-stat-label">最高身高</span>
        <b>{{ profile.maxHeight.toFixed(5) }}</b>
      </div>
      <div class="sk-lxgw-stat">
        <span class="sk-lxgw-stat-label">最矮身高</span>
        <b>{{ profile.minHeight.toFixed(5) }}</b>
      </div>
    </div>

    <div class="sk-lxgw-section-head">
      <span class="sk-lxgw-tag">🏷️</span>
      <h3>装扮信息</h3>
      <span class="sk-lxgw-count">共 {{ profile.outfits.length }} 件</span>
    </div>

    <div v-if="profile.outfits.length" class="sk-lxgw-outfits">
      <div v-for="item in profile.outfits" :key="item.slot" class="sk-lxgw-outfit">
        <OutfitLogo
          v-if="showLogos"
          :slot="item.slot"
          :id="item.id"
          :line="line"
          size="large"
        />
        <div class="sk-lxgw-outfit-info">
          <span class="sk-lxgw-label">{{ item.label }}</span>
          <span v-if="names[item.slot]" class="sk-lxgw-name">{{ names[item.slot] }}</span>
          <span class="sk-lxgw-id">ID {{ item.id }}</span>
        </div>
      </div>
    </div>
    <p v-else class="sk-empty">未在离线数据中找到装扮信息</p>
  </div>
</template>
