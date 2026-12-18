import { decompressLz4Block } from './lz4'

export const SKY_O_LINK_STRICT_PREFIX = 'https://sky.thatg.co/o='

const COMPACT_OUTFIT_KEYS: Record<string, string> = {
  b: 'body',
  w: 'wing',
  ms: 'mask',
  n: 'neck',
  f: 'feet',
  hn: 'horn',
  fc: 'face',
  p: 'prop',
  ht: 'hat',
}

const COMPACT_SCALAR_KEYS: Record<string, string> = {
  s: 'scale',
  v: 'voice',
  a: 'attitude',
  e: 'seed',
  r: 'refreshversion',
}

export const OUTFIT_SLOTS:[string, string][] = [
  ['body', '裤子'],
  ['hair', '发型'],
  ['mask', '面具'],
  ['wing', '斗篷'],
  ['neck', '项链'],
  ['feet', '鞋子'],
  ['hat', '头饰'],
  ['face', '脸饰'],
  ['prop', '背饰'],
  ['horn', '角饰'],
]

export interface OfflineOutfit {
  slot: string
  label: string
  id: string
  empty: boolean
  detail?: Record<string, unknown>
}

export interface OfflineProfile {
  source: 'offline'
  payload: string
  code: string
  heightValue: number
  scale: number
  currentHeight: number
  maxHeight: number
  minHeight: number
  wornCount: number
  outfits: OfflineOutfit[]
  meta: Record<string, unknown>
  parsedAt: number
}

export function isSkyOfflineUrl(input: string): boolean {
  const trimmed = String(input || '').trim()
  return trimmed.includes(SKY_O_LINK_STRICT_PREFIX) && extractSkyOfflinePayload(trimmed).length > 0
}

export function extractSkyOfflinePayload(input: string): string {
  const trimmed = String(input || '').trim()
  const start = trimmed.indexOf(SKY_O_LINK_STRICT_PREFIX)
  if (start === -1) return ''
  const payload = trimmed.slice(start + SKY_O_LINK_STRICT_PREFIX.length)
  return payload.split(/[\s<>\]\)）】。；;，,"']+/)[0].replace(/=+$/, '')
}

export function calculateHeightIndex(heightValue: number, scale: number): number {
  return 7.6 - 8.3 * scale - 3.0 * heightValue
}

function decodeBase64Url(payload: string): Uint8Array {
  const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4)
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

function round5(value: number): number {
  return Number(value.toFixed(5))
}

export function parseSkyOfflineUrl(rawUrl: string): OfflineProfile {
  const payload = extractSkyOfflinePayload(rawUrl)
  if (!payload) throw new Error('无效的光遇离线扫码链接')

  let compressed: Uint8Array
  try {
    compressed = decodeBase64Url(payload)
  } catch {
    throw new Error('Base64 解码失败，请确认链接是否完整')
  }
  if (!compressed.length) throw new Error('Base64 解码结果为空')

  let rawBytes: Uint8Array
  try {
    rawBytes = decompressLz4Block(compressed)
  } catch (err) {
    throw new Error(`LZ4 解压失败，请确认链接是否完整：${err instanceof Error ? err.message : String(err)}`)
  }

  let jsonText: string
  try {
    jsonText = new TextDecoder('utf-8', { fatal: true }).decode(rawBytes)
  } catch {
    throw new Error('解压后不是合法的 UTF-8 文本')
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(jsonText)
  } catch {
    throw new Error('解压后不是合法的 JSON 数据')
  }

  const normalized = normalizeDecodedPayload(parsed)
  const heightVal = Number(normalized.height)
  const scaleVal = Number(normalized.scale)
  if (!Number.isFinite(heightVal)) throw new Error('扫码数据中缺少 height 身高值')
  if (!Number.isFinite(scaleVal)) throw new Error('扫码数据中缺少 scale 体型值')

  const outfits: OfflineOutfit[] = []
  for (const [slot, label] of OUTFIT_SLOTS) {
    const item = normalized[slot]
    if (item === undefined || item === null) continue
    const id = normalizeOutfitId(extractOutfitId(item))
    if (!id) continue
    outfits.push({
      slot,
      label,
      id,
      empty: isEmptyOutfit(slot, id),
      detail: typeof item === 'object' && !Array.isArray(item) ? (item as Record<string, unknown>) : undefined,
    })
  }

  const meta: Record<string, unknown> = {}
  for (const key of ['voice', 'attitude', 'seed', 'refreshversion', 'uuid']) {
    if (normalized[key] !== undefined) meta[key] = normalized[key]
  }

  return {
    source: 'offline',
    payload,
    code: `o=${payload.slice(0, 8)}...`,
    heightValue: round5(heightVal),
    scale: round5(scaleVal),
    currentHeight: round5(calculateHeightIndex(heightVal, scaleVal)),
    maxHeight: round5(calculateHeightIndex(2.0, scaleVal)),
    minHeight: round5(calculateHeightIndex(-2.0, scaleVal)),
    outfits,
    wornCount: outfits.filter(item => !item.empty).length,
    meta,
    parsedAt: Date.now(),
  }
}

function extractOutfitId(item: unknown): string {
  if (Array.isArray(item)) return String(item[0] ?? '')
  if (typeof item === 'string' || typeof item === 'number') return String(item).trim()
  if (item && typeof item === 'object' && 'id' in item) {
    const id = (item as { id?: unknown }).id
    if (id !== undefined && id !== null) return String(id).trim()
  }
  return ''
}

function normalizeDecodedPayload(payload: unknown): Record<string, unknown> {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('JSON 根节点不是有效对象')
  }

  const result: Record<string, unknown> = {}

  for (const [key, value] of Object.entries(payload as Record<string, unknown>)) {
    if (key === 'h') {
      if (Array.isArray(value) && value.length > 0) {
        result.hair = outfitArrayToDict(value)
      } else {
        result.height = value
      }
      continue
    }

    if (key in COMPACT_OUTFIT_KEYS && Array.isArray(value) && value.length > 0) {
      result[COMPACT_OUTFIT_KEYS[key]] = outfitArrayToDict(value)
      continue
    }

    if (key in COMPACT_SCALAR_KEYS) {
      result[COMPACT_SCALAR_KEYS[key]] = value
      continue
    }

    result[key] = value
  }

  return result
}

function outfitArrayToDict(arr: unknown[]): Record<string, unknown> {
  const keys = ['id', 'tex', 'pat', 'mask', 'dye']
  const res: Record<string, unknown> = {}
  keys.forEach((k, idx) => {
    if (idx < arr.length) res[k] = arr[idx]
  })
  return res
}

// 不能按 _None 后缀或图标推断，常驻光头、无面和无翼都是有效装扮。
const emptyIds: Record<string, string> = {
  face: '3599986885', feet: '1532093990', hat: '1470462579',
  horn: '3680499229', neck: '3800884691', prop: '2035109393',
}

export function normalizeOutfitId(value: unknown): string {
  if (typeof value !== 'number' && typeof value !== 'string') return ''
  const id = String(value).trim()
  if (!/^-?\d{1,10}$/.test(id)) return ''
  const n = Number(id)
  if (n < -2147483648 || n > 4294967295) return ''
  return n === -1 ? '0' : String(n >>> 0)
}

export function isEmptyOutfit(slot: string, id: string): boolean {
  return id === '0' || emptyIds[slot] === id
}
