<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { VPImage } from 'vitepress/theme'

const { frontmatter } = useData()

const heroImage = computed(() => frontmatter.value.hero?.image)
const heroAlt = computed(() => {
  const image = heroImage.value
  if (image && typeof image === 'object' && 'alt' in image && image.alt) {
    return image.alt as string
  }
  return '光遇身高与装扮查询 logo'
})

const menuItems = [
  {
    label: 'GitHub · FastAPI 项目',
    sub: '出图与查询 API 源码',
    href: 'https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api',
  },
  {
    label: 'Gitee · FastAPI 项目',
    sub: '出图与查询 API 国内镜像',
    href: 'https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-draw-api',
  },
  {
    label: 'GitHub · WinUI & WebUI 项目',
    sub: '模型查看器源码与更新',
    href: 'https://github.com/VincentZyuApps/SkyModelViewerWinuiAndWebui',
  },
  {
    label: 'Gitee · WinUI & WebUI 项目',
    sub: '模型查看器国内镜像',
    href: 'https://gitee.com/vincent-zyu/SkyModelViewerWinuiAndWebui',
  },
  {
    label: 'GitHub · Koishi 插件',
    sub: '插件源码与更新',
    href: 'https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query',
  },
  {
    label: 'Gitee · Koishi 插件',
    sub: '国内镜像仓库',
    href: 'https://gitee.com/vincent-zyu/koishi-plugin-skykid-height-cosmetic-query',
  },
  {
    label: 'GitHub · VitePress 文档页',
    sub: '文档站源码与更新',
    href: 'https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page',
  },
  {
    label: 'Gitee · VitePress 文档页',
    sub: '文档站国内镜像',
    href: 'https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-query-vitepress-doc-page',
  },
  {
    label: '作者 GitHub 主页',
    sub: '@VincentZyu233',
    href: 'https://github.com/VincentZyu233',
  },
]

// 连续点击彩蛋：时间窗内点击达到阈值后弹出菜单
const CLICK_WINDOW_MS = 2500
const CLICK_THRESHOLD = 10

const bouncing = ref(false)
const menuOpen = ref(false)
const triggerRef = ref<HTMLButtonElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const menuPos = ref({ top: 0, left: 0 })
const menuMaxHeight = ref<number | null>(null)

const clickTimes: number[] = []
let bounceTimer: number | undefined

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function updateMenuPos(estWidth = 264, estHeight = 460) {
  const trigger = triggerRef.value
  if (!trigger || typeof window === 'undefined') return
  const rect = trigger.getBoundingClientRect()
  const menu = menuRef.value
  const menuWidth = menu?.offsetWidth || estWidth
  const menuHeight = menu?.scrollHeight || estHeight
  const gap = 10
  const margin = 8
  const below = Math.max(0, window.innerHeight - rect.bottom - gap - margin)
  const above = Math.max(0, rect.top - gap - margin)
  const placeBelow = below >= Math.min(menuHeight, above)
  const available = placeBelow ? below : above
  const height = Math.min(menuHeight, available)
  const top = placeBelow ? rect.bottom + gap : rect.top - gap - height
  const half = menuWidth / 2
  const left = Math.min(
    Math.max(rect.left + rect.width / 2, half + margin),
    window.innerWidth - half - margin,
  )
  menuPos.value = { top, left }
  menuMaxHeight.value = available
}

function playBounce() {
  if (prefersReducedMotion()) return
  bouncing.value = false
  window.clearTimeout(bounceTimer)
  nextTick(() => {
    requestAnimationFrame(() => {
      bouncing.value = true
      bounceTimer = window.setTimeout(() => {
        bouncing.value = false
      }, 650)
    })
  })
}

function openMenu() {
  updateMenuPos()
  menuOpen.value = true
  nextTick(() => updateMenuPos())
}

function closeMenu(restoreFocus = false) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (restoreFocus) triggerRef.value?.focus()
}

function onTriggerClick(e: MouseEvent) {
  if (e.button !== 0 && e.detail !== 0) return
  playBounce()

  const now = Date.now()
  clickTimes.push(now)
  while (clickTimes.length && now - clickTimes[0] > CLICK_WINDOW_MS) {
    clickTimes.shift()
  }
  if (clickTimes.length >= CLICK_THRESHOLD) {
    clickTimes.length = 0
    openMenu()
  }
}

function onDocumentClick(e: MouseEvent) {
  if (!menuOpen.value) return
  const target = e.target as Node | null
  if (!target) return
  if (menuRef.value?.contains(target) || triggerRef.value?.contains(target)) return
  closeMenu()
}

function onDocumentKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeMenu(true)
}

watch(menuOpen, (open) => {
  if (typeof document === 'undefined') return
  if (open) {
    document.addEventListener('click', onDocumentClick)
    document.addEventListener('keydown', onDocumentKeydown)
    window.addEventListener('resize', updateMenuPos)
    window.addEventListener('scroll', updateMenuPos, { capture: true, passive: true })
    nextTick(() => {
      menuRef.value?.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true })
    })
  } else {
    document.removeEventListener('click', onDocumentClick)
    document.removeEventListener('keydown', onDocumentKeydown)
    window.removeEventListener('resize', updateMenuPos)
    window.removeEventListener('scroll', updateMenuPos, true)
  }
})

onBeforeUnmount(() => {
  window.clearTimeout(bounceTimer)
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', onDocumentClick)
    document.removeEventListener('keydown', onDocumentKeydown)
    window.removeEventListener('resize', updateMenuPos)
    window.removeEventListener('scroll', updateMenuPos, true)
  }
})
</script>

<template>
  <div class="hero-logo">
    <button
      ref="triggerRef"
      type="button"
      class="hero-logo-trigger"
      :class="{ 'is-bouncing': bouncing }"
      aria-label="站点 Logo"
      aria-haspopup="menu"
      :aria-expanded="menuOpen"
      @pointerdown="playBounce"
      @click="onTriggerClick"
    >
      <VPImage
        v-if="heroImage"
        class="hero-logo-img"
        :image="heroImage"
        :alt="heroAlt"
        draggable="false"
      />
    </button>

    <Teleport to="body">
      <Transition name="hero-logo-menu">
        <div
          v-if="menuOpen"
          ref="menuRef"
          class="hero-logo-menu"
          role="menu"
          aria-label="彩蛋菜单"
          :style="{
            top: menuPos.top + 'px',
            left: menuPos.left + 'px',
            maxHeight: menuMaxHeight === null ? undefined : menuMaxHeight + 'px',
          }"
          @click.stop
        >
          <p class="hero-logo-menu-title">🎉 彩蛋解锁</p>
          <a
            v-for="item in menuItems"
            :key="item.href"
            class="hero-logo-menu-item"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            @click="closeMenu()"
          >
            <span class="item-main">{{ item.label }}</span>
            <span class="item-sub">{{ item.sub }}</span>
          </a>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.hero-logo {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  transform: translate(-50%, -50%);
}

.hero-logo-trigger {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 24px;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

.hero-logo-trigger::before {
  content: '';
  position: absolute;
  inset: -14%;
  z-index: 0;
  border-radius: 50%;
  background:
    radial-gradient(circle at 50% 44%, rgba(107, 137, 255, 0.46) 0%, rgba(134, 172, 255, 0.34) 34%, rgba(255, 214, 138, 0.38) 58%, rgba(255, 214, 138, 0) 76%),
    radial-gradient(circle at 50% 60%, rgba(78, 205, 224, 0.28) 0%, rgba(78, 205, 224, 0) 66%);
  filter: blur(10px);
  pointer-events: none;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease;
}


.hero-logo-trigger:focus-visible {
  outline: 3px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}

:deep(.hero-logo-img) {
  position: relative;
  z-index: 1;
  width: 192px;
  height: 192px;
  object-fit: contain;
  user-select: none;
  transform-origin: center;
  transition:
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    filter 0.3s ease;
  filter: drop-shadow(0 8px 18px rgba(23, 32, 68, 0.18)) drop-shadow(0 0 14px rgba(255, 214, 120, 0.32));
  will-change: transform;
}

@media (min-width: 640px) {
  :deep(.hero-logo-img) {
    width: 256px;
    height: 256px;
  }
}

@media (min-width: 960px) {
  :deep(.hero-logo-img) {
    width: 320px;
    height: 320px;
  }
}

@media (hover: hover) {
  .hero-logo-trigger:hover::before {
    transform: scale(1.08);
  }

  .hero-logo-trigger:hover :deep(.hero-logo-img) {
    transform: scale(1.06) rotate(-4deg);
    filter: drop-shadow(0 12px 24px rgba(79, 110, 247, 0.32)) drop-shadow(0 0 20px rgba(255, 214, 120, 0.46));
  }
}

.hero-logo-trigger:active :deep(.hero-logo-img) {
  transform: scale(0.94) rotate(2deg);
}

.hero-logo-trigger.is-bouncing :deep(.hero-logo-img) {
  animation: hero-logo-bounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes hero-logo-bounce {
  0% {
    transform: scale(1) rotate(0deg);
  }
  25% {
    transform: scale(0.92) rotate(-6deg);
  }
  55% {
    transform: scale(1.08) rotate(5deg);
  }
  80% {
    transform: scale(0.98) rotate(-2deg);
  }
  100% {
    transform: scale(1) rotate(0deg);
  }
}

.hero-logo-menu {
  position: fixed;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 264px;
  max-width: calc(100vw - 16px);
  padding: 0 6px 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-elv);
  box-shadow: 0 16px 36px -12px rgba(23, 32, 68, 0.35);
  transform: translateX(-50%);
  text-align: left;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--vp-c-divider) transparent;
}

.hero-logo-menu-title {
  position: sticky;
  top: 0;
  z-index: 1;
  flex-shrink: 0;
  margin: 0 -6px 2px;
  padding: 8px 12px 6px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  font-size: 12px;
  font-weight: 700;
  color: var(--vp-c-text-3);
}

.hero-logo-menu-item {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  gap: 1px;
  padding: 6px 8px;
  border-radius: 8px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.hero-logo-menu-item:hover,
.hero-logo-menu-item:focus-visible {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  outline: none;
}

.hero-logo-menu-item:focus-visible {
  box-shadow: 0 0 0 2px var(--vp-c-brand-1);
}

.item-main {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.35;
}

.item-sub {
  font-size: 10px;
  line-height: 1.3;
  color: var(--vp-c-text-3);
}

.hero-logo-menu-enter-active,
.hero-logo-menu-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.hero-logo-menu-enter-from,
.hero-logo-menu-leave-to {
  opacity: 0;
  transform: translate(-50%, -6px) scale(0.96);
}

@media (prefers-reduced-motion: reduce) {
  .hero-logo-trigger::before {
    transition: none;
  }

  :deep(.hero-logo-img) {
    transition: none !important;
    filter: none;
  }

  .hero-logo-trigger:hover::before,
  .hero-logo-trigger:hover :deep(.hero-logo-img),
  .hero-logo-trigger:active :deep(.hero-logo-img),
  .hero-logo-trigger.is-bouncing :deep(.hero-logo-img) {
    animation: none !important;
    transform: none !important;
  }

  .hero-logo-menu-enter-active,
  .hero-logo-menu-leave-active {
    transition: none !important;
  }
}
</style>
