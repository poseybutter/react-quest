import { withBase } from './url'

describe('withBase', () => {
  it('base 뒤에 경로를 붙인다 (슬래시 중복·누락 방지)', () => {
    expect(withBase('/stage/05/', '/react-quest')).toBe('/react-quest/stage/05/')
    expect(withBase('/stage/05/', '/react-quest/')).toBe('/react-quest/stage/05/')
    expect(withBase('stages/', '/react-quest')).toBe('/react-quest/stages/')
  })

  it('base 가 루트면 경로 그대로', () => {
    expect(withBase('/stages/', '/')).toBe('/stages/')
  })
})
