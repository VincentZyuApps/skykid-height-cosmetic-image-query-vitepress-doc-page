import jsQR from 'jsqr'

async function loadBitmap(blob: Blob): Promise<{ source: CanvasImageSource; width: number; height: number; close?: () => void }> {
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

export async function decodeQrFromBlob(blob: Blob): Promise<string> {
  if (!blob || !blob.size) throw new Error('图片内容为空')

  const image = await loadBitmap(blob)
  try {
    const maxDim = Math.max(image.width, image.height)
    if (!maxDim) throw new Error('图片尺寸无效')
    const scale = maxDim > 1600 ? 1200 / maxDim : 1
    const width = Math.max(1, Math.round(image.width * scale))
    const height = Math.max(1, Math.round(image.height * scale))

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) throw new Error('当前浏览器不支持 Canvas 2D')
    ctx.drawImage(image.source, 0, 0, width, height)
    const imageData = ctx.getImageData(0, 0, width, height)
    const result = jsQR(imageData.data, width, height, { inversionAttempts: 'attemptBoth' })
    const text = result?.data?.trim()
    if (!text) throw new Error('未识别到二维码，请换一张更清晰、完整的二维码截图')
    return text
  } finally {
    image.close?.()
  }
}
