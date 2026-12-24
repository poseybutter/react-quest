/**
 * 픽셀 스프라이트 → 이미지(SVG data URI) 변환.
 * 시안은 스프라이트 1픽셀마다 box-shadow 를 썼지만, 사이트는 셀마다 1x1 사각형인 SVG 로 만들어
 * <img> 에 넣고 크기만 키운다. canvas 가 아니라서 빌드(서버) 단계에서도 그대로 HTML 에 들어간다.
 */

export type Palette = Readonly<Record<string, string>>

export interface Cell {
  x: number
  y: number
  color: string
}

export interface SpriteImage {
  /** SVG data URI */
  url: string
  /** 가로·세로 셀 수 */
  w: number
  h: number
}

const cache = new Map<string, SpriteImage>()

/** 문자 격자 → 셀 목록. '.' 은 투명, 팔레트에 없는 문자는 무시 */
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

/** 같은 색 셀을 한 path 로 묶은 SVG (서버·브라우저·jsdom 어디서나 동일하게 생성) */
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
