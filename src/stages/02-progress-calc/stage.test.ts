import { calcProgress } from './calcProgress.js'
import stage from './index'

describe('STAGE 02 · 수강률 계산기 만들기', () => {
  it(stage.meta.criteria[0], () => {
    expect(calcProgress(5, 14)).toBe('35.7%')
  })

  it(stage.meta.criteria[1], () => {
    expect(calcProgress(0, 0)).toBe('계산 불가')
  })

  it(stage.meta.criteria[2], () => {
    expect(stage.sources.map((s) => s.name)).toContain('calcProgress.js')
    expect(stage.answer.testResult).toContain('35.7%')
    expect(stage.answer.testResult).toContain('계산 불가')
  })

  describe('예외 입력', () => {
    it('전체가 음수여도 계산 불가', () => expect(calcProgress(1, -3)).toBe('계산 불가'))
    it('숫자가 아니면 계산 불가', () => {
      expect(calcProgress(Number.NaN, 14)).toBe('계산 불가')
      expect(calcProgress(5, Number.NaN)).toBe('계산 불가')
    })
    it('완료 0개는 0.0%', () => expect(calcProgress(0, 14)).toBe('0.0%'))
    it('전부 완료는 100.0%', () => expect(calcProgress(14, 14)).toBe('100.0%'))
  })
})
