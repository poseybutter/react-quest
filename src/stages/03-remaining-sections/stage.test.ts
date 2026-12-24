import { fetchRecords, getRemainingTitles, sections } from './solution.js'
import stage from './index'

describe('STAGE 03 · 남은 섹션만 골라내기', () => {
  it(stage.meta.criteria[0], async () => {
    expect(sections).toHaveLength(3)
    expect(sections.filter((s) => s.completed)).toHaveLength(1)
    expect(await getRemainingTitles(false, 0)).toEqual(['자바스크립트 기본', '자바스크립트 심화'])
  })

  it(stage.meta.criteria[1], async () => {
    expect(await getRemainingTitles(true, 0)).toBe('기록을 불러올 수 없어요')
  })

  it(stage.meta.criteria[2], async () => {
    const before = JSON.parse(JSON.stringify(sections))
    await getRemainingTitles(false, 0)
    await getRemainingTitles(true, 0)
    expect(sections).toEqual(before)

    // 불러온 기록을 바꿔도 원본에 영향 없음
    const records = await fetchRecords(false, 0)
    records[0].completed = false
    expect(sections[0].completed).toBe(true)

    expect(stage.answer.testResult).toContain('자바스크립트 기본, 자바스크립트 심화')
    expect(stage.answer.testResult).toContain('기록을 불러올 수 없어요')
  })
})
