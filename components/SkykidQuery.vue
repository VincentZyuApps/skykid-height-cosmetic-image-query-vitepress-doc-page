<script setup lang="ts">
import { computed, markRaw, onMounted, ref, watch } from 'vue'
import {
  isSkyOfflineUrl,
  parseSkyOfflineUrl,
  type OfflineProfile,
} from '../lib/offline/decoder'
import { decodeQrFromBlob } from '../lib/qr'
import {
  clearRecent,
  loadRecent,
  pushRecent,
  removeRecent,
} from '../lib/recent'
import { LINES, normalizeApiBaseUrl, resolveOutfitNames, type Line, type ResultStyle } from './api'
import LineSwitch from './LineSwitch.vue'
import StyleSwitcher from './StyleSwitcher.vue'
import RecentQueries from './RecentQueries.vue'
import SkykidVitepress from './skykid/SkykidVitepress.vue'
import SkykidLxgw from './skykid/SkykidLxgw.vue'
import SkykidApple from './skykid/SkykidApple.vue'

interface RecentSkykidEntry {
  id: string
  input: string
  code: string
  currentHeight: number
  outfitCount: number
  savedAt: number
}

const RECENT_KEY = 'skykid:recent:offline:v1'
const STYLE_KEY = 'skykid:result:style'
const API_LOGOS_KEY = 'skykid:api-logos'
const LINE_KEY = 'skykid:api-line'
const MAX_QR_IMAGE_BYTES = 20 * 1024 * 1024

const input = ref('')
const savedApiLogos = typeof localStorage !== 'undefined' ? localStorage.getItem(API_LOGOS_KEY) : null
const apiLogos = ref(savedApiLogos === '1' || savedApiLogos === 'true')
watch(apiLogos, (v) => {
  try {
    localStorage.setItem(API_LOGOS_KEY, v ? '1' : '0')
  } catch {
    /* ignore */
  }
})
const savedLine = typeof localStorage !== 'undefined' ? (localStorage.getItem(LINE_KEY) as Line | null) : null
const line = ref<Line>(savedLine === 'cf' || savedLine === 'custom' ? savedLine : 'direct')
const BASE_KEY = 'skykid:custom-api-base'
const savedBase = typeof localStorage !== 'undefined' ? localStorage.getItem(BASE_KEY) : null
const customBase = ref(normalizeApiBaseUrl(savedBase ?? '') || LINES.custom.base)
const draftBase = ref(customBase.value)
const baseError = ref('')
const revision = ref(0)
const apiBase = computed(() => line.value === 'custom' ? customBase.value : LINES[line.value].base)

function applyBase() {
  const value = normalizeApiBaseUrl(draftBase.value)
  if (!value) {
    baseError.value = '请输入完整的 HTTP 或 HTTPS 地址，去掉账号、查询参数和片段。'
    return
  }
  draftBase.value = customBase.value = value
  baseError.value = ''
  revision.value++
  try { localStorage.setItem(BASE_KEY, value) } catch {}
}

watch(line, (v) => {
  try {
    localStorage.setItem(LINE_KEY, v)
  } catch {
    /* ignore */
  }
})
const loading = ref(false)
const error = ref('')
const hint = ref('')
const profile = ref<OfflineProfile | null>(null)
const cosmeticNames = ref<Record<string, string>>({})
const namesLoading = ref(false)
const namesError = ref('')
let namesRequestId = 0
const recent = ref<RecentSkykidEntry[]>([])
const qrPreview = ref('')
const fileInputRef = ref<HTMLInputElement | null>(null)
const resultRef = ref<HTMLElement | null>(null)

watch([apiLogos, apiBase, profile, revision], (_, __, onCleanup) => {
  namesRequestId += 1
  const requestId = namesRequestId
  cosmeticNames.value = {}
  namesError.value = ''
  if (!apiLogos.value || !profile.value) {
    namesLoading.value = false
    return
  }
  const currentProfile = profile.value
  const items: Record<string, string> = {}
  for (const outfit of currentProfile.outfits) {
    if (outfit.id) items[outfit.slot] = outfit.id
  }
  if (!Object.keys(items).length) {
    namesLoading.value = false
    return
  }
  namesLoading.value = true
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10000)
  onCleanup(() => { clearTimeout(timeout); controller.abort() })
  void (async () => {
    try {
      const names = await resolveOutfitNames(apiBase.value, items, controller.signal)
      if (requestId !== namesRequestId) return
      const next: Record<string, string> = {}
      for (const outfit of currentProfile.outfits) {
        const raw = names[outfit.slot]
        if (typeof raw !== 'string') continue
        const name = raw.trim()
        if (name && name !== '【待标】') next[outfit.slot] = name
      }
      cosmeticNames.value = next
    } catch (e: unknown) {
      if (requestId !== namesRequestId) return
      cosmeticNames.value = {}
      namesError.value = controller.signal.aborted ? '连接超时' : e instanceof Error ? e.message : String(e)
    } finally {
      clearTimeout(timeout)
      if (requestId === namesRequestId) namesLoading.value = false
    }
  })()
})

const savedStyle =
  typeof localStorage !== 'undefined' ? (localStorage.getItem(STYLE_KEY) as ResultStyle | null) : null
const style = ref<ResultStyle>(
  savedStyle === 'vitepress' || savedStyle === 'apple' || savedStyle === 'lxgw'
    ? savedStyle
    : 'lxgw',
)
watch(style, (v) => {
  try {
    localStorage.setItem(STYLE_KEY, v)
  } catch {
    /* ignore */
  }
})

const styleComp = computed(() =>
  markRaw(
    style.value === 'lxgw'
      ? SkykidLxgw
      : style.value === 'apple'
        ? SkykidApple
        : SkykidVitepress,
  ),
)

const recentItems = computed(() =>
  recent.value.map((item) => ({
    id: item.id,
    title: item.code,
    meta: `身高 ${item.currentHeight.toFixed(3)} · 装扮 ${item.outfitCount} 件`,
    savedAt: item.savedAt,
  })),
)

onMounted(() => {
  recent.value = loadRecent<RecentSkykidEntry>(RECENT_KEY)
})

function setQrPreview(url: string) {
  if (qrPreview.value) URL.revokeObjectURL(qrPreview.value)
  qrPreview.value = url
}

function parseInput(raw?: string) {
  const text = (raw ?? input.value).trim()
  error.value = ''
  hint.value = ''
  profile.value = null
  if (!text) {
    error.value = '请输入离线扫码链接，或粘贴 / 上传二维码图片'
    return
  }
  if (!isSkyOfflineUrl(text)) {
    error.value = '仅支持 https://sky.thatg.co/o= 开头的离线扫码链接或对应的二维码图片，请确认内容完整'
    return
  }
  loading.value = true
  try {
    const parsed = parseSkyOfflineUrl(text)
    profile.value = parsed
    const normalizedInput = `https://sky.thatg.co/o=${parsed.payload}`
    input.value = normalizedInput
    recent.value = pushRecent<RecentSkykidEntry>(RECENT_KEY, recent.value, {
      id: parsed.payload.slice(0, 24),
      input: normalizedInput,
      code: parsed.code,
      currentHeight: parsed.currentHeight,
      outfitCount: parsed.wornCount,
      savedAt: Date.now(),
    })
    hint.value = '已在浏览器本地完成解析，数据未上传服务器'
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    loading.value = false
  }
}

async function handleQrBlob(blob: Blob, sourceLabel: string) {
  if (loading.value) return
  error.value = ''
  hint.value = ''
  loading.value = true
  const previewUrl = URL.createObjectURL(blob)
  setQrPreview(previewUrl)
  try {
    const qrText = await decodeQrFromBlob(blob, {
      onProgress(message) {
        hint.value = message
      },
    })
    input.value = qrText
    hint.value = `已从${sourceLabel}识别二维码内容，正在本地解析…`
    loading.value = false
    parseInput(qrText)
    if (profile.value) hint.value = `已从${sourceLabel}识别二维码并在浏览器本地解析完成`
  } catch (e: unknown) {
    hint.value = ''
    profile.value = null
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    loading.value = false
  }
}

function onTextareaPaste(e: ClipboardEvent) {
  const clipboard = e.clipboardData
  if (!clipboard) return
  const items = Array.from(clipboard.items || [])
  const imageItem = items.find((item) => item.type.startsWith('image/'))
  const file = imageItem?.getAsFile() || Array.from(clipboard.files || []).find((f) => f.type.startsWith('image/'))
  if (file) {
    e.preventDefault()
    handleQrBlob(file, '剪贴板')
  }
}

async function pasteQrFromClipboard() {
  error.value = ''
  hint.value = ''
  try {
    if (!navigator.clipboard || typeof navigator.clipboard.read !== 'function') {
      throw new Error('当前浏览器不支持读取剪贴板图片，请使用 Ctrl+V 直接粘贴到文本框或选择图片')
    }
    const items = await navigator.clipboard.read()
    for (const item of items) {
      const imageType = item.types.find((type) => type.startsWith('image/'))
      if (!imageType) continue
      const blob = await item.getType(imageType)
      await handleQrBlob(blob, '剪贴板')
      return
    }
    throw new Error('剪贴板中没有图片，请先复制光遇二维码截图')
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : String(e)
  }
}

function pickQrImage() {
  if (loading.value) return
  fileInputRef.value?.click()
}

function onQrFileChange(e: Event) {
  const inputEl = e.target as HTMLInputElement
  const file = inputEl.files?.[0]
  inputEl.value = ''
  if (!file || loading.value) return
  const looksLikeImage =
    file.type.startsWith('image/') ||
    /\.(png|jpe?g|webp|gif|bmp|avif|heic|heif)$/i.test(file.name)
  if (!looksLikeImage) {
    error.value = '请选择二维码图片文件（PNG / JPG / WebP 等）'
    hint.value = ''
    return
  }
  if (file.size > MAX_QR_IMAGE_BYTES) {
    error.value = '图片文件过大，请选择 20 MB 以内的二维码截图'
    hint.value = ''
    return
  }
  void handleQrBlob(file, '所选图片')
}

function onDrop(e: DragEvent) {
  const file = Array.from(e.dataTransfer?.files || []).find((f) => f.type.startsWith('image/'))
  if (file) handleQrBlob(file, '拖拽图片')
  else {
    error.value = '请拖入二维码图片文件'
  }
}

function onPickRecent(id: string) {
  const entry = recent.value.find((item) => item.id === id)
  if (!entry) return
  input.value = entry.input
  parseInput(entry.input)
}

function onRemoveRecent(id: string) {
  recent.value = removeRecent<RecentSkykidEntry>(RECENT_KEY, recent.value, id)
}

function onClearRecent() {
  clearRecent(RECENT_KEY)
  recent.value = []
}

function clearAll() {
  input.value = ''
  profile.value = null
  error.value = ''
  hint.value = ''
  setQrPreview('')
  if (fileInputRef.value) fileInputRef.value.value = ''
}
</script>

<template>
  <div class="query-panel">
    <div class="skykid-toolbar">
      <label class="api-switch" :title="apiLogos ? '开启：从所选 API 解析装扮中文名并加载装扮图标' : '关闭：纯浏览器本地解析，不请求 API'">
        <input v-model="apiLogos" type="checkbox" role="switch" :aria-checked="apiLogos" />
        <span class="api-switch-track" aria-hidden="true"><span class="api-switch-thumb"></span></span>
        <span class="api-switch-text">
          <b>装扮名称图标 API 加强</b>
          <small>{{ apiLogos ? '已开启：从 API 解析装扮中文名并加载图标' : '已关闭：纯浏览器本地解析，不请求 API' }}</small>
        </span>
      </label>
      <div class="api-line-wrap">
        <span class="api-line-label">API 线路</span>
        <LineSwitch v-model="line" />
      </div>
    </div>

    <form v-if="line === 'custom'" class="custom-api" @submit.prevent="applyBase">
      <div class="custom-api-heading">
        <label for="custom-base">自定义 API 地址</label>
        <a href="https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api" target="_blank" rel="noopener noreferrer">FastAPI 后端源码 ↗</a>
      </div>
      <div class="custom-api-controls">
        <input id="custom-base" v-model="draftBase" type="text" inputmode="url" autocomplete="off"
          spellcheck="false" aria-describedby="api-hint" :aria-invalid="!!baseError" @input="baseError = ''">
        <button type="submit">应用</button>
      </div>
      <small id="api-hint" aria-live="polite" :class="{ invalid: baseError }">
        {{ baseError || (draftBase !== customBase ? '新地址尚未应用' : '当前使用 ' + customBase) }}
        · 可带路径前缀。只向所选服务发送部位和 ID，请使用可信地址。
      </small>
    </form>

    <div class="skykid-input-box" @dragover.prevent @drop.prevent="onDrop">
      <textarea
        v-model="input"
        class="skykid-textarea"
        rows="4"
        spellcheck="false"
        placeholder="粘贴 https://sky.thatg.co/o=... 离线扫码链接，或选择 / 粘贴 / 拖入二维码图片"
        @paste="onTextareaPaste"
        @keydown.ctrl.enter.prevent="parseInput()"
        @keydown.meta.enter.prevent="parseInput()"
      ></textarea>
      <div class="skykid-input-actions">
        <button type="button" class="query-btn" :disabled="loading" @click="parseInput()">
          <span v-if="loading" class="loading-spinner" aria-hidden="true"></span>
          {{ loading ? '解析中…' : '🔍 本地解析' }}
        </button>
        <button type="button" class="pick-qr-btn" :disabled="loading" @click="pickQrImage">
          🖼️ 选择二维码图片
        </button>
        <button type="button" class="paste-qr-btn" :disabled="loading" @click="pasteQrFromClipboard">
          📋 粘贴二维码图片
        </button>
        <button type="button" class="ghost-btn" :disabled="loading || (!input && !profile)" @click="clearAll">
          清空
        </button>
      </div>
      <input
        ref="fileInputRef"
        class="qr-file-input"
        type="file"
        accept="image/*"
        tabindex="-1"
        aria-hidden="true"
        :disabled="loading"
        @change="onQrFileChange"
      />
      <div class="skykid-paste-row">
        <div v-if="qrPreview" class="qr-preview">
          <img :src="qrPreview" alt="已选择的二维码预览" />
          <span>已接收二维码图片（仅本地识别）</span>
        </div>
      </div>
    </div>

    <p class="skykid-privacy-note">
      🔒 二维码和链接只在浏览器内解析。{{ apiLogos ? '所选 API 会收到装扮部位和数字 ID，用于查名和取图。' : 'API 已关闭，选择线路或填写地址不会发出查询。' }}
    </p>

    <RecentQueries
      v-if="recentItems.length"
      :items="recentItems"
      @pick="onPickRecent"
      @remove="onRemoveRecent"
      @clear="onClearRecent"
    />

    <p v-if="error" class="query-error" role="alert">{{ error }}</p>
    <p v-if="hint" class="skykid-hint" role="status" aria-live="polite">{{ hint }}</p>

    <section
      v-if="profile"
      ref="resultRef"
      class="result-card"
      :class="`skykid-style-${style}`"
    >
      <div class="result-head">
        <div>
          <h2 class="result-title">🧚 光崽档案</h2>
          <p class="result-sub">
            离线数据 {{ profile.code }} · 已穿戴 {{ profile.wornCount }} / {{ profile.outfits.length }} ·
            {{ apiLogos ? `API 名称与图标已开启（${LINES[line].label}${namesLoading ? ' · 正在解析名称' : ''}）` : '纯本地解析模式' }}
          </p>
        </div>
        <div class="result-actions">
          <StyleSwitcher v-model="style" />
        </div>
      </div>

      <component
        :is="styleComp"
        :profile="profile"
        :show-logos="apiLogos"
        :key="apiBase + revision"
        :base="apiBase"
        :names="cosmeticNames"
      />

      <p v-if="apiLogos" class="skykid-api-note">
        装扮图标与中文名来自{{ LINES[line].label }} API{{ namesLoading ? '，正在解析装扮中文名…' : '' }}{{ namesError ? `，名称解析失败：${namesError}` : '' }}。加载失败不影响本地解析。<span v-if="namesError && line === 'custom'">请检查服务地址、跨域配置和浏览器的本地网络权限。</span>
      </p>
      <p v-else class="skykid-local-note">
        ✨ 当前为纯浏览器本地解析，未请求任何 API。打开顶部开关可额外加载装扮图标与中文名。
      </p>
    </section>
  </div>
</template>
