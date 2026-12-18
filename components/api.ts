export type Line = 'direct' | 'cf' | 'custom'
export type ResultStyle = 'vitepress' | 'lxgw' | 'apple'

export const LINES: Record<Line, { label: string; base: string }> = {
  direct: { label: '国内直连', base: 'https://skykid-height-cosmetic-image.vincentzyu233.cn' },
  custom: { label: '自定义', base: 'http://127.0.0.1:60704' },
  cf: { label: 'CF 线路', base: 'https://cf-skykid-height-cosmetic-image.vincentzyu233.cn' },
}

export function cosmeticIconUrl(slot: string, id: string, base: string, size = 'small'): string {
  return `${base}/img/cosmetic/${encodeURIComponent(slot)}/${encodeURIComponent(id)}?size=${encodeURIComponent(size)}`
}

export function normalizeApiBaseUrl(input: string): string {
  const value = input.trim()
  if (!/^https?:\/\/[^/]/i.test(value) || /[\s\\?#]/.test(value)) return ''
  try {
    const url = new URL(value)
    if (!url.hostname || url.username || url.password) return ''
    return url.href.replace(/\/+$/, '')
  } catch {
    return ''
  }
}

// 自建线路只接收部位和 ID。失败时不向其他线路重试。
export async function resolveOutfitNames(base: string, items: Record<string, string>, signal: AbortSignal) {
  const response = await fetch(`${base}/api/v1/resolve-outfits`, {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    redirect: 'error',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
    signal,
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const payload = await response.json()
  if (payload?.code !== 200 || !payload.data) throw new Error('名称解析失败')
  return payload.data as Record<string, string | null>
}
