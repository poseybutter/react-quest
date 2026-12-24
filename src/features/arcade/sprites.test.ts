import { getSprites } from './sprites'

describe('로고 구름', () => {
  it('좌우 여백이 같아 이미지 가운데에 온다', () => {
    const { cloud } = getSprites()
    const svg = decodeURIComponent(cloud.url)
    const xs = [...svg.matchAll(/M(\d+) \d+h1/g)].map((m) => Number(m[1]))
    const left = Math.min(...xs)
    const right = cloud.w - 1 - Math.max(...xs)
    expect(left).toBe(right)
  })
})
