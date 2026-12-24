/**
 * 시작 화면 배경 스테이지의 배치 계산 (시안의 renderVals 이식).
 * DOM 을 모르는 순수 함수라 화면 비율별로 테스트할 수 있다.
 * 좌표 단위는 "스테이지 px" — 화면에는 `k` 배율로 확대해 그린다.
 */

export const TILE = 24

export type RunKind = 'plat' | 'wall'

export interface Run {
  left: number
  top: number
  width: number
  height: number
  kind: RunKind
}

export interface EnemyDef {
  left: number
  top: number
  width: number
  speed: string
  delay: string
}

export interface ItemDef {
  left: number
  top: number
  kind: 'star' | 'coffee'
  points: number
  delay: string
}

export interface BubbleDef {
  left: number
  top: number
  rise: number
  size: number
  tint: 'green' | 'blue'
  trapped: boolean
  dur: string
  delay: string
  wdelay: string
}

export interface StarDef {
  left: string
  top: string
  size: number
  color: string
  delay: string
}

export interface ArcadeLayout {
  orientation: 'landscape' | 'portrait'
  /** 스테이지 확대 배율 */
  k: number
  stageW: number
  stageH: number
  runs: Run[]
  enemies: EnemyDef[]
  items: ItemDef[]
  bubbles: BubbleDef[]
  mascot: { left: number; top: number }
  player: { left: number; top: number }
}

const run = (x: number, y: number, w: number, h: number, kind: RunKind): Run => ({
  left: x * TILE,
  top: y * TILE,
  width: w * TILE,
  height: h * TILE,
  kind,
})

// ── 가로 화면 기본 배치 (1440×900 기준, 좌우 대칭) ──
// 2칸 벽 + 가운데가 뚫린 천장 + 하트 모양 발판 + 아래 계단. 가운데는 로고·패널 자리.
function landscapeRuns(): Run[] {
  const runs: Run[] = [run(0, -60, 2, 98, 'wall'), run(58, -60, 2, 98, 'wall'), run(0, 35, 60, 3, 'wall')]
  const mirror = (x: number, y: number, w: number, h: number) => {
    runs.push(run(x, y, w, h, 'plat'))
    runs.push(run(60 - x - w, y, w, h, 'plat'))
  }
  mirror(2, 3, 9, 1)
  mirror(14, 3, 9, 1)

  const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...']
  HEART.forEach((row, dy) => {
    let x = 0
    while (x < row.length) {
      if (row[x] !== '#') {
        x++
        continue
      }
      let end = x
      while (end < row.length && row[end] === '#') end++
      mirror(5 + x, 7 + dy, end - x, 1)
      x = end
    }
  })

  mirror(5, 16, 7, 1)
  mirror(4, 19, 1, 11)
  ;[[8, 23], [10, 25], [12, 27], [14, 29]].forEach(([x, y]) => mirror(x, y, 3, 1))
  mirror(5, 30, 1, 1)
  return runs
}

const ENEMY_BASE = [
  { left: 120, top: 336, width: 168, speed: '3.4s' },
  { left: 1152, top: 336, width: 168, speed: '3s' },
  { left: 1000, top: 792, width: 320, speed: '7s' },
  { left: 160, top: 792, width: 240, speed: '5s' },
]

const ITEM_BASE: Array<Omit<ItemDef, 'delay'>> = [
  { left: 144, top: 128, kind: 'star', points: 500 },
  { left: 200, top: 512, kind: 'coffee', points: 100 },
  { left: 1200, top: 512, kind: 'coffee', points: 100 },
  { left: 1272, top: 128, kind: 'star', points: 500 },
]

const withDelay = <T extends object>(list: T[], step: number): Array<T & { delay: string }> =>
  list.map((o, i) => ({ ...o, delay: `-${(i * step).toFixed(1)}s` }))

/** 거품 26개: 인덱스에서 결정적으로 만들어 새로고침해도 같은 배치 */
export function baseBubbles(): Array<Omit<BubbleDef, 'top' | 'rise'>> {
  return Array.from({ length: 26 }, (_, i) => {
    const trapped = i % 4 === 1
    return {
      left: 60 + ((i * 211) % 1300),
      size: trapped ? 70 : 30 + ((i * 13) % 34),
      tint: i % 3 === 2 ? 'blue' : 'green',
      trapped,
      dur: `${8 + ((i * 7) % 10)}s`,
      delay: `-${((i * 1.3) % 17).toFixed(1)}s`,
      wdelay: `-${((i * 0.3) % 1.4).toFixed(1)}s`,
    }
  })
}

export function baseStars(): StarDef[] {
  const colors = ['#FFFFFF', '#C9D6FF', '#FFFFFF', '#FFE680']
  return Array.from({ length: 40 }, (_, i) => ({
    left: `${((i * 43) % 96) + 2}%`,
    top: `${((i * 29 + (i % 7) * 5) % 90) + 3}%`,
    size: i % 4 === 0 ? 4 : 2,
    color: colors[i % 4],
    delay: `-${((i * 0.37) % 2.4).toFixed(2)}s`,
  }))
}

function portrait(w: number, h: number): ArcadeLayout {
  // 너비 720 기준 스테이지를 화면 높이만큼 세우고, 양옆 짧은 발판만 둔다
  const k = w / 720
  const H = Math.ceil(h / k)
  const rows = Math.floor(H / TILE)
  const floorY = rows - 3
  const r1 = Math.round(rows * 0.16)
  const r2 = Math.round(rows * 0.38)
  const r3 = Math.round(rows * 0.6)
  const r4 = Math.round(rows * 0.8)
  const items = withDelay(ITEM_BASE, 0.8)

  return {
    orientation: 'portrait',
    k,
    stageW: 720,
    stageH: H,
    runs: [
      run(0, -10, 2, rows + 20, 'wall'),
      run(28, -10, 2, rows + 20, 'wall'),
      run(0, floorY, 30, 4, 'wall'),
      run(2, r1, 6, 1, 'plat'),
      run(22, r1, 6, 1, 'plat'),
      run(2, r2, 5, 1, 'plat'),
      run(23, r3, 5, 1, 'plat'),
      run(2, r3, 4, 1, 'plat'),
      run(22, r4, 6, 1, 'plat'),
    ],
    enemies: [
      { left: 48, top: r2 * TILE - 48, width: 120, speed: '3s', delay: '0s' },
      { left: 528, top: r4 * TILE - 48, width: 144, speed: '3.4s', delay: '-1s' },
      { left: 380, top: floorY * TILE - 48, width: 280, speed: '5s', delay: '-2s' },
    ],
    items: [
      { ...items[0], left: 96, top: r1 * TILE - 40 },
      { ...items[1], left: 600, top: r3 * TILE - 40 },
    ],
    bubbles: baseBubbles().map((b) => ({ ...b, left: Math.round(b.left / 2), top: H, rise: -(H + 120) })),
    mascot: { left: 576, top: r1 * TILE - 48 },
    player: { left: 72, top: floorY * TILE - 80 },
  }
}

function landscape(w: number, h: number): ArcadeLayout {
  // 1440×900 을 화면에 맞춰 확대하고, 남는 쪽(가로 또는 세로)으로 스테이지를 늘려 항상 화면을 꽉 채운다
  const k = Math.min(w / 1440, h / 900)
  // 1e-6: 소수 오차로 1440 이 1441 로 올림되는 것 방지
  const stageW = Math.ceil(w / k - 1e-6)
  const stageH = Math.ceil(h / k - 1e-6)
  const shift = stageW - 1440
  const drop = stageH - 900
  // 세로로 늘어난 만큼: 천장·하트는 그대로, 중간 발판(적 포함)은 절반, 계단·바닥은 전부 내린다
  const down = (top: number) => (top < 320 ? 0 : top < 400 ? Math.round(drop / 2) : drop)
  // 화면 오른쪽 절반에 있는 요소는 가로로 늘어난 만큼 밀어서 대칭 유지
  const moveX = <T extends { left: number }>(o: T): T => (o.left >= 720 ? { ...o, left: o.left + shift } : o)
  const move = <T extends { left: number; top: number }>(o: T): T => ({ ...moveX(o), top: o.top + down(o.top) })
  const stretch = (r: Run): Run => {
    if (r.top < 0) return { ...moveX(r), height: r.height + drop } // 양옆 벽: 바닥까지 연장
    if (r.width >= 1440) return { ...r, top: r.top + drop, width: r.width + shift } // 바닥: 가로 전체
    return move(r)
  }

  return {
    orientation: 'landscape',
    k,
    stageW,
    stageH,
    runs: landscapeRuns().map(stretch),
    enemies: withDelay(ENEMY_BASE, 0.9).map(move),
    items: withDelay(ITEM_BASE, 0.8).map(move),
    bubbles: baseBubbles().map((b) => ({ ...moveX(b), top: stageH, rise: -(stageH + 100) })),
    mascot: { left: 1188 + shift, top: 120 },
    player: { left: 96, top: 760 + drop },
  }
}

export function computeLayout(w: number, h: number): ArcadeLayout {
  const width = Math.max(1, w)
  const height = Math.max(1, h)
  return width / height < 1 ? portrait(width, height) : landscape(width, height)
}
