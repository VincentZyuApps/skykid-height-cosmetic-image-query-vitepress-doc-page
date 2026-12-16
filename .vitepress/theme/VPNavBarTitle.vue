<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { useSidebar } from 'vitepress/dist/client/theme-default/composables/sidebar.js'
import VPImage from 'vitepress/dist/client/theme-default/components/VPImage.vue'

const { site, theme } = useData()
const { hasSidebar } = useSidebar()
</script>

<template>
  <div class="VPNavBarTitle" :class="{ 'has-sidebar': hasSidebar }">
    <a
      class="logo-link"
      href="https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub 仓库主页"
      title="GitHub 仓库主页"
    >
      <VPImage v-if="theme.logo" class="logo" :image="theme.logo" />
    </a>
    <a class="title" :href="withBase('/')">
      <span v-if="theme.siteTitle" v-html="theme.siteTitle"></span>
      <span v-else-if="theme.siteTitle === undefined">{{ site.title }}</span>
    </a>
  </div>
</template>

<style scoped>
.VPNavBarTitle {
  display: flex;
  align-items: center;
  width: 100%;
  height: var(--vp-nav-height);
  border-bottom: 1px solid transparent;
}

.logo-link,
.title {
  display: flex;
  align-items: center;
  height: 100%;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.logo-link {
  position: relative;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  margin-right: 4px;
  border-radius: 50%;
  isolation: isolate;
}

.logo-link::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 50%;
  background:
    radial-gradient(circle at 50% 44%, rgba(255, 246, 208, 0.95) 0%, rgba(255, 217, 134, 0.62) 32%, rgba(112, 144, 255, 0.42) 68%, rgba(112, 144, 255, 0.18) 100%);
  box-shadow:
    0 0 12px rgba(108, 140, 255, 0.32),
    inset 0 0 6px rgba(255, 255, 255, 0.55);
  transition: transform 0.26s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.26s ease;
}


.title {
  font-size: 16px;
  font-weight: 600;
}

.title span {
  display: inline-block;
  transform-origin: left center;
  transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.2s ease;
}

:deep(.logo) {
  position: relative;
  z-index: 1;
  height: 32px;
  width: 32px;
  flex-shrink: 0;
  object-fit: contain;
  transform-origin: center;
  transition: transform 0.26s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.26s ease;
  filter: drop-shadow(0 2px 6px rgba(79, 110, 247, 0.24));
  will-change: transform;
}

@media (hover: hover) {
  .logo-link:hover::before {
    transform: scale(1.05);
    box-shadow:
      0 0 18px rgba(108, 140, 255, 0.46),
      inset 0 0 7px rgba(255, 255, 255, 0.7);
  }

  .logo-link:hover :deep(.logo) {
    transform: scale(1.08) rotate(-4deg);
    filter: drop-shadow(0 3px 8px rgba(79, 110, 247, 0.4));
  }

  .title:hover span {
    color: var(--vp-c-brand-1);
    transform: translateX(1px) translateY(-1px);
  }
}

.logo-link:active :deep(.logo) {
  transform: scale(0.93) rotate(2deg);
  transition-duration: 0.08s;
}

.title:active span {
  transform: scale(0.97);
  transition-duration: 0.08s;
}

@media (prefers-reduced-motion: reduce) {
  .title span,
  :deep(.logo),
  .logo-link::before {
    transition: none;
  }

  .logo-link:hover::before,
  .logo-link:hover :deep(.logo),
  .logo-link:active :deep(.logo),
  .title:hover span,
  .title:active span {
    transform: none;
  }
}

@media (min-width: 960px) {
  .VPNavBarTitle.has-sidebar {
    border-bottom-color: var(--vp-c-divider);
  }
}
</style>
