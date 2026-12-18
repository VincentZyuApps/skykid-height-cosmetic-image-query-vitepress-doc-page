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
  <div class="sk-vp">
    <div class="sk-vp-stats">
      <div class="sk-vp-stat primary">
        <b>{{ profile.currentHeight.toFixed(5) }}</b>
        <span>当前身高</span>
      </div>
      <div class="sk-vp-stat">
        <b>{{ profile.scale.toFixed(5) }}</b>
        <span>体型值 s</span>
      </div>
      <div class="sk-vp-stat">
        <b>{{ profile.heightValue.toFixed(5) }}</b>
        <span>身高值 h</span>
      </div>
      <div class="sk-vp-stat">
        <b>{{ profile.maxHeight.toFixed(5) }}</b>
        <span>最高身高</span>
      </div>
      <div class="sk-vp-stat">
        <b>{{ profile.minHeight.toFixed(5) }}</b>
        <span>最矮身高</span>
      </div>
    </div>

    <div class="sk-vp-section-head">
      <h3>🎒 装扮信息</h3>
      <span>已穿戴 {{ profile.wornCount }} / {{ profile.outfits.length }}</span>
    </div>

    <div v-if="profile.outfits.length" class="sk-vp-outfits">
      <div v-for="item in profile.outfits" :key="item.slot" class="sk-vp-outfit">
        <div class="sk-vp-outfit-top">
          <OutfitLogo
            v-if="showLogos"
            :slot="item.slot"
            :id="item.id"
            :base="base"
            size="large"
          />
          <div class="sk-vp-outfit-titles">
            <span class="sk-vp-slot">{{ item.label }}</span>
            <span v-if="item.empty || names[item.slot]" class="sk-vp-name">{{ item.empty ? '未穿戴' : names[item.slot] }}</span>
          </div>
        </div>
        <div class="sk-vp-id">ID {{ item.id }}</div>
      </div>
    </div>
    <p v-else class="sk-empty">未在离线数据中找到装扮信息</p>
  </div>
</template>
