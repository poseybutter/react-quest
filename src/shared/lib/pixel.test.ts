import { cellsFromRows, renderRows } from './pixel'

describe('cellsFromRows', () => {
  it("'.' 과 팔레트에 없는 문자는 건너뛴다", () => {
    const cells = cellsFromRows(['R.', '.X'], { R: '#f00' })
    expect(cells).toEqual([{ x: 0, y: 0, color: '#f00' }])
  })
})

describe('renderRows', () => {
  it('가로·세로 셀 수를 돌려준다', () => {
    const sprite = renderRows('test-sprite', ['RR', 'R.', 'R.'], { R: '#f00' })
    expect(sprite.w).toBe(2)
    expect(sprite.h).toBe(3)
  })

  it('SVG data URI 를 만들고 같은 색 셀은 한 path 로 묶는다', () => {
    const sprite = renderRows('svg-sprite', ['RB', 'R.'], { R: '#f00', B: '#00f' })
    const svg = decodeURIComponent(sprite.url.replace('data:image/svg+xml,', ''))
    expect(sprite.url.startsWith('data:image/svg+xml,')).toBe(true)
    expect(svg).toContain('viewBox="0 0 2 2"')
    expect(svg.match(/<path /g)).toHaveLength(2)
    expect(svg).toContain('d="M0 0h1v1h-1zM0 1h1v1h-1z"')
  })

  it('같은 key 는 같은 객체를 재사용한다', () => {
    const a = renderRows('same-key', ['R'], { R: '#f00' })
    const b = renderRows('same-key', ['R'], { R: '#f00' })
    expect(a).toBe(b)
  })
})
