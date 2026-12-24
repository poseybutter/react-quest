import { buildRegistry, buildSlots, neighbors, slots, stages } from './registry'
import { ROADMAP } from './planned'
import { defineStage, type StageModule } from './types'

const make = (id: string, over: Partial<StageModule['meta']> = {}): StageModule =>
  defineStage({
    meta: { id, topic: 't', title: `title-${id}`, minutes: 5, criteria: ['c'], ...over },
    sources: [{ name: 'a.js', code: '', language: 'js' }],
    answer: { implementation: 'x', testResult: 'y' },
  })

describe('buildRegistry', () => {
  it('id 순서로 정렬한다', () => {
    const list = buildRegistry({ './b/index.ts': { default: make('02') }, './a/index.ts': { default: make('01') } })
    expect(list.map((s) => s.meta.id)).toEqual(['01', '02'])
  })

  it('id 중복을 거부한다', () => {
    expect(() => buildRegistry({ './a/index.ts': { default: make('01') }, './b/index.ts': { default: make('01') } })).toThrow(/중복/)
  })

  it('두 자리 숫자가 아닌 id 를 거부한다', () => {
    expect(() => buildRegistry({ './a/index.ts': { default: make('1') } })).toThrow(/두 자리/)
  })

  it('완료 기준·풀이 코드·답이 비면 거부한다', () => {
    expect(() => buildRegistry({ './a/index.ts': { default: make('01', { criteria: [] }) } })).toThrow(/완료 기준/)
    const noSource = { ...make('01'), sources: [] }
    expect(() => buildRegistry({ './a/index.ts': { default: noSource } })).toThrow(/풀이 코드/)
    const noAnswer = { ...make('01'), answer: { implementation: 'x', testResult: ' ' } }
    expect(() => buildRegistry({ './a/index.ts': { default: noAnswer } })).toThrow(/테스트 결과/)
  })
})

describe('buildSlots', () => {
  it('로드맵 순서를 유지하고 구현된 스테이지를 연결한다', () => {
    const result = buildSlots([make('02')], [
      { id: '01', topic: 'a', title: 'A', minutes: 1 },
      { id: '02', topic: 'b', title: 'B', minutes: 2 },
    ])
    expect(result[0].stage).toBeUndefined()
    expect(result[1].stage?.meta.id).toBe('02')
    expect(result[1].title).toBe('title-02') // 구현된 모듈의 메타가 우선
  })

  it('로드맵에 없는 스테이지도 누락하지 않는다', () => {
    const result = buildSlots([make('99')], [])
    expect(result.map((s) => s.id)).toEqual(['99'])
  })
})

describe('실제 스테이지 등록 현황', () => {
  it('STAGE 01~05 가 구현되어 있다', () => {
    expect(stages.map((s) => s.meta.id)).toEqual(['01', '02', '03', '04', '05'])
  })

  it('로드맵 14개가 모두 슬롯으로 나온다', () => {
    expect(slots).toHaveLength(ROADMAP.length)
    expect(slots.filter((s) => s.stage)).toHaveLength(5)
  })

  it('모든 스테이지에 답·완료 기준·풀이 코드가 있다', () => {
    for (const s of stages) {
      expect(s.answer.implementation.trim().length, `${s.meta.id} implementation`).toBeGreaterThan(0)
      expect(s.answer.testResult.trim().length, `${s.meta.id} testResult`).toBeGreaterThan(0)
      expect(s.meta.criteria.length, `${s.meta.id} criteria`).toBeGreaterThan(0)
      expect(s.sources.every((f) => f.code.trim().length > 0), `${s.meta.id} sources`).toBe(true)
    }
  })

  it.each(stages.map((s) => [s.meta.id, s] as const))('STAGE %s: 제출 양식 글자 수(핵심 코드 8,000자, 나머지 4,000자) 이내', (_, s) => {
    expect(s.sources.reduce((n, f) => n + f.code.length, 0)).toBeLessThanOrEqual(8000)
    expect(s.answer.implementation.length + s.answer.testResult.length).toBeLessThanOrEqual(4000)
  })

  it('팀 간 순위·비교 표현이 없다', () => {
    for (const s of stages) {
      const text = [s.answer.implementation, s.answer.testResult, s.meta.title, ...s.sources.map((f) => f.code)].join('\n')
      expect(text, s.meta.id).not.toMatch(/순위|랭킹|리더보드|1위/)
    }
  })
})

describe('neighbors', () => {
  it('양 끝은 이전·다음이 없다', () => {
    expect(neighbors('01')).toEqual({ prev: undefined, next: '02' })
    expect(neighbors('14')).toEqual({ prev: '13', next: undefined })
  })

  it('없는 id 는 빈 객체', () => {
    expect(neighbors('99')).toEqual({})
  })
})
