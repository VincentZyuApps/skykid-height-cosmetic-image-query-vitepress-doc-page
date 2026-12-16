export type Line = 'direct' | 'cf'
export type ResultStyle = 'vitepress' | 'lxgw' | 'apple'

export const LINES: Record<Line, { label: string; base: string }> = {
  direct: { label: '国内直连', base: 'https://skykid-height-cosmetic-image.vincentzyu233.cn' },
  cf: { label: 'CF 线路', base: 'https://cf-skykid-height-cosmetic-image.vincentzyu233.cn' },
}

export function cosmeticIconUrl(slot: string, id: string, line: Line, size = 'small'): string {
  return `${LINES[line].base}/img/cosmetic/${encodeURIComponent(slot)}/${encodeURIComponent(id)}?size=${encodeURIComponent(size)}`
}
