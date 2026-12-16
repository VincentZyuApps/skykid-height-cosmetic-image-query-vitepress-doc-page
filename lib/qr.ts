import jsQR from 'jsqr'
import type { ReaderOptions } from 'zxing-wasm/reader'

const MAX_JSQR_FULL_DIM = 2400
const MAX_JSQR_UPSCALE_DIM = 3200
const MAX_ZXING_FULL_DIM = 3200
const MAX_TILE_DIM = 2000
const CENTER_CROP_RATIO = 0.72

const ZXING_READER_OPTIONS: ReaderOptions = {
  formats: ['QRCode'],
  tryHarder: true,
  tryRotate: true,
  tryInvert: true,
  tryDownscale: true,
  tryDenoise: true,
  maxNumberOfSymbols: 1,
}

interface LoadedImage {
  source: CanvasImageSource
  width: number
  height: number
  close?: () => void
}

interface ImageRegion {
  x: number
  y: number
  width: number
  height: number
}

type ZxingReader = typeof import('zxing-wasm/reader')

let zxingPromise: Promise<ZxingReader> | null = null
let zxingUnavailable = false

async function loadBitmap(blob: Blob): Promise<LoadedImage> {
  if (typeof createImageBitmap === 'function') {
    const bitmap = await createImageBitmap(blob)
    return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() }
  }
  const url = URL.createObjectURL(blob)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error('图片加载失败'))
      el.src = url
    })
    return { source: img, width: img.naturalWidth, height: img.naturalHeight }
  } finally {
    URL.revokeObjectURL(url)
  }
}

function renderRegion(image: LoadedImage, region: ImageRegion, scale: number): ImageData {
  const sx = Math.max(0, Math.round(region.x))
  const sy = Math.max(0, Math.round(region.y))
  const sw = Math.max(1, Math.min(image.width - sx, Math.round(region.width)))
  const sh = Math.max(1, Math.min(image.height - sy, Math.round(region.height)))
  const width = Math.max(1, Math.round(sw * scale))
  const height = Math.max(1, Math.round(sh * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('当前浏览器不支持 Canvas 2D')
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image.source, sx, sy, sw, sh, 0, 0, width, height)
  return ctx.getImageData(0, 0, width, height)
}

function centerRegion(width: number, height: number, ratio: number): ImageRegion {
  const cropWidth = Math.max(1, Math.round(width * ratio))
  const cropHeight = Math.max(1, Math.round(height * ratio))
  return {
    x: Math.floor((width - cropWidth) / 2),
    y: Math.floor((height - cropHeight) / 2),
    width: cropWidth,
    height: cropHeight,
  }
}

function axisPositions(size: number, tileSize: number, count: number): number[] {
  if (count <= 1 || tileSize >= size) return [0]
  const max = size - tileSize
  return Array.from({ length: count }, (_, index) => Math.round((max * index) / (count - 1)))
}

function buildTileRegions(width: number, height: number): ImageRegion[] {
  const maxDim = Math.max(width, height)
  const grid = maxDim <= 2200 ? 2 : maxDim <= 4800 ? 3 : 4
  const fraction = grid === 2 ? 0.62 : grid === 3 ? 0.45 : 0.35
  const tileWidth = Math.max(1, Math.round(width * fraction))
  const tileHeight = Math.max(1, Math.round(height * fraction))
  const xs = axisPositions(width, tileWidth, grid)
  const ys = axisPositions(height, tileHeight, grid)
  const regions: ImageRegion[] = []
  for (const y of ys) {
    for (const x of xs) {
      regions.push({ x, y, width: tileWidth, height: tileHeight })
    }
  }
  return regions
}

function readJsQr(data: ImageData): string {
  try {
    const result = jsQR(data.data, data.width, data.height, { inversionAttempts: 'attemptBoth' })
    return result?.data?.trim() || ''
  } catch {
    return ''
  }
}

async function getZxingReader(): Promise<ZxingReader | null> {
  if (zxingUnavailable) return null
  if (!zxingPromise) {
    zxingPromise = (async () => {
      const [reader, wasmModule] = await Promise.all([
        import('zxing-wasm/reader'),
        import('zxing-wasm/reader/zxing_reader.wasm?url'),
      ])
      const wasmUrl = wasmModule.default
      await reader.prepareZXingModule({
        overrides: {
          locateFile: (path: string, prefix: string) => (path.endsWith('.wasm') ? wasmUrl : `${prefix || ''}${path}`),
        },
        fireImmediately: true,
      })
      return reader
    })()
    try {
      await zxingPromise
    } catch {
      zxingPromise = null
      zxingUnavailable = true
      return null
    }
  }
  return zxingPromise
}

async function readZxing(data: ImageData): Promise<string> {
  const reader = await getZxingReader()
  if (!reader) return ''
  try {
    const results = await reader.readBarcodes(data, ZXING_READER_OPTIONS)
    return results.find((item) => item.text && item.text.trim())?.text.trim() || ''
  } catch {
    return ''
  }
}

function yieldToUi(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

export interface DecodeQrOptions {
  onProgress?: (message: string) => void
}

export async function decodeQrFromBlob(blob: Blob, options: DecodeQrOptions = {}): Promise<string> {
  if (!blob || !blob.size) throw new Error('图片内容为空')

  const image = await loadBitmap(blob)
  try {
    const { width: imageWidth, height: imageHeight } = image
    const maxDim = Math.max(imageWidth, imageHeight)
    if (!maxDim) throw new Error('图片尺寸无效')

    const report = (message: string) => options.onProgress?.(message)
    const fullRegion: ImageRegion = { x: 0, y: 0, width: imageWidth, height: imageHeight }
    report('正在本地识别二维码…')

    // A1：整图原生/有界分辨率
    const fullScale = Math.min(1, MAX_JSQR_FULL_DIM / maxDim)
    let text = readJsQr(renderRegion(image, fullRegion, fullScale))
    if (text) return text
    await yieldToUi()

    // A2：居中裁剪，排除截图背景与卡片边框干扰
    const cropped = centerRegion(imageWidth, imageHeight, CENTER_CROP_RATIO)
    const croppedScale = Math.min(1, MAX_JSQR_FULL_DIM / Math.max(cropped.width, cropped.height))
    text = readJsQr(renderRegion(image, cropped, croppedScale))
    if (text) return text
    await yieldToUi()

    // A3：整图放大，提高小模块二维码的可读性
    const upscale = Math.min(1.6, MAX_JSQR_UPSCALE_DIM / maxDim)
    if (upscale > fullScale * 1.15) {
      text = readJsQr(renderRegion(image, fullRegion, upscale))
      if (text) return text
      await yieldToUi()
    }

    // B1：zxing-wasm 整图兜底（旋转/反色/降噪），按需加载本站托管的 wasm
    report('正在深度识别二维码…')
    const zxingFullScale = Math.min(1, MAX_ZXING_FULL_DIM / maxDim)
    text = await readZxing(renderRegion(image, fullRegion, zxingFullScale))
    if (text) return text

    // A4 + B2：重叠分块，覆盖不在中心、尺寸很小或拍屏场景
    const tiles = buildTileRegions(imageWidth, imageHeight)
    for (let index = 0; index < tiles.length; index++) {
      const tile = tiles[index]
      const tileScale = Math.min(1.6, MAX_TILE_DIM / Math.max(tile.width, tile.height))
      const tileData = renderRegion(image, tile, tileScale)
      text = await readZxing(tileData)
      if (text) return text
      text = readJsQr(tileData)
      if (text) return text
      if (index === 0) await yieldToUi()
    }

    throw new Error('未识别到二维码，请尝试裁剪到二维码区域、靠近重拍或避开反光后重试')
  } finally {
    image.close?.()
  }
}
