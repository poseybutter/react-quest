import { baseBubbles, baseStars, computeLayout, TILE } from './layout'

describe('computeLayout', () => {
  it('가로 1440×900: 시안 원본 배치 (배율 1, 이동 없음)', () => {
    const l = computeLayout(1440, 900)
    expect(l.orientation).toBe('landscape')
    expect(l.k).toBe(1)
    expect(l.stageW).toBe(1440)
    expect(l.mascot).toEqual({ left: 1188, top: 120 })
    expect(l.player).toEqual({ left: 96, top: 760 })
    expect(l.enemies).toHaveLength(4)
    expect(l.items).toHaveLength(4)
    expect(l.bubbles).toHaveLength(26)
  })

  it('가로로 더 넓은 화면: 높이에 맞추고 오른쪽 요소를 늘어난 만큼 민다', () => {
    const l = computeLayout(1920, 900)
    expect(l.k).toBe(1)
    expect(l.stageW).toBe(1920)
    const shift = 480
    expect(l.mascot.left).toBe(1188 + shift)
    // 바닥은 화면 폭만큼 늘어남
    const floor = l.runs.find((r) => r.top === 35 * TILE && r.kind === 'wall')
    expect(floor?.width).toBe(1440 + shift)
    // 오른쪽 벽도 오른쪽 끝으로 이동
    expect(Math.max(...l.runs.map((r) => r.left))).toBe(58 * TILE + shift)
  })

  it('가로로 좁은 화면(4:3): 너비에 맞춰 축소', () => {
    const l = computeLayout(1024, 768)
    expect(l.k).toBeCloseTo(1024 / 1440, 5)
    expect(l.stageW).toBe(1440)
  })

  it.each([
    [2560, 1271], [1920, 1080], [1440, 900], [1366, 650], [1187, 1008], [1024, 768], [1000, 1000], [820, 1180], [390, 844], [320, 568],
  ])('%i×%i: 바닥과 양옆 벽이 화면 끝까지 닿는다', (w, h) => {
    const l = computeLayout(w, h)
    const EPS = 0.01
    const walls = l.runs.filter((r) => r.kind === 'wall')
    const floor = walls.find((r) => r.top > 0)!
    const sides = walls.filter((r) => r.top < 0)

    expect(floor.top * l.k).toBeLessThan(h)
    expect((floor.top + floor.height) * l.k).toBeGreaterThanOrEqual(h - EPS)
    expect(floor.width * l.k).toBeGreaterThanOrEqual(w - EPS)
    expect(sides).toHaveLength(2)
    for (const s of sides) expect((s.top + s.height) * l.k).toBeGreaterThanOrEqual(h - EPS)
    expect(Math.max(...sides.map((s) => (s.left + s.width) * l.k))).toBeGreaterThanOrEqual(w - EPS)
  })

  it('세로 화면(모바일 390×844): 너비 720 기준 세로 스테이지', () => {
    const l = computeLayout(390, 844)
    expect(l.orientation).toBe('portrait')
    expect(l.stageW).toBe(720)
    expect(l.k).toBeCloseTo(390 / 720, 5)
    expect(l.stageH * l.k).toBeGreaterThanOrEqual(844)
    expect(l.enemies).toHaveLength(3)
    expect(l.items).toHaveLength(2)
  })

  it('세로 화면: 모든 요소가 스테이지 폭(720) 안에 있다', () => {
    const l = computeLayout(820, 1180)
    for (const r of l.runs) expect(r.left + r.width).toBeLessThanOrEqual(720)
    for (const e of l.enemies) expect(e.left + e.width).toBeLessThanOrEqual(720)
    expect(l.player.top).toBeLessThan(l.stageH)
  })

  it('0 이하 크기에도 터지지 않는다', () => {
    expect(() => computeLayout(0, 0)).not.toThrow()
  })
})

describe('결정적 배치', () => {
  it('거품: 26개, 4번째마다 적이 갇혀 있음, 크기는 항상 양수', () => {
    const b = baseBubbles()
    expect(b).toHaveLength(26)
    expect(b.filter((x) => x.trapped)).toHaveLength(7)
    expect(b.every((x) => x.size > 0)).toBe(true)
    expect(baseBubbles()).toEqual(b)
  })

  it('별: 40개, 퍼센트 좌표', () => {
    const s = baseStars()
    expect(s).toHaveLength(40)
    expect(s.every((x) => /%$/.test(x.left) && /%$/.test(x.top))).toBe(true)
  })
})
