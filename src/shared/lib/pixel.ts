/** 서버 렌더링 지원을 위한 SVG 변환 (canvas 사용 불가) */

export type Palette = Readonly<Record<string, string>>

export interface Cell {
  x: number
  y: number
  color: string
}

export interface SpriteImage {
  url: string
  w: number
  h: number
}

const cache = new Map<string, SpriteImage>()

export function cellsFromRows(rows: readonly string[], palette: Palette): Cell[] {
  const cells: Cell[] = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const color = palette[row[x]]
      if (row[x] !== '.' && color) cells.push({ x, y, color })
    }
  })
  return cells
}

function toSvg(cells: readonly Cell[], w: number, h: number): string {
  const byColor = new Map<string, string[]>()
  for (const c of cells) {
    const list = byColor.get(c.color) ?? []
    list.push(`M${c.x} ${c.y}h1v1h-1z`)
    byColor.set(c.color, list)
  }
  const paths = [...byColor].map(([color, d]) => `<path fill="${color}" d="${d.join('')}"/>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${paths}</svg>`
}

export function renderCells(key: string, cells: readonly Cell[], w: number, h: number): SpriteImage {
  const hit = cache.get(key)
  if (hit) return hit
  const sprite: SpriteImage = { url: `data:image/svg+xml,${encodeURIComponent(toSvg(cells, w, h))}`, w, h }
  cache.set(key, sprite)
  return sprite
}

export function renderRows(key: string, rows: readonly string[], palette: Palette): SpriteImage {
  const w = Math.max(...rows.map((r) => r.length))
  return renderCells(key, cellsFromRows(rows, palette), w, rows.length)
}
