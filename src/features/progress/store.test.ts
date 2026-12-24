import { createLocalStorageRepository, isStageCleared, toggleCriterion } from './store'

describe('toggleCriterion', () => {
  it('기준을 켜고 끈다 (원본 상태는 바뀌지 않는다)', () => {
    const a = {}
    const b = toggleCriterion(a, '01', 1)
    expect(b['01']).toEqual([1])
    expect(a).toEqual({})
    expect(toggleCriterion(b, '01', 1)['01']).toEqual([])
  })

  it('index 를 오름차순으로 유지한다', () => {
    let s = toggleCriterion({}, '02', 2)
    s = toggleCriterion(s, '02', 0)
    expect(s['02']).toEqual([0, 2])
  })
})

describe('isStageCleared', () => {
  it('모든 기준을 체크해야 클리어', () => {
    expect(isStageCleared({ '01': [0, 1] }, '01', 3)).toBe(false)
    expect(isStageCleared({ '01': [0, 1, 2] }, '01', 3)).toBe(true)
  })

  it('기준이 없으면 클리어 아님', () => {
    expect(isStageCleared({}, '99', 0)).toBe(false)
  })
})

describe('localStorage repository', () => {
  it('저장한 값을 읽고, 같은 값이면 같은 참조를 돌려준다', () => {
    const repo = createLocalStorageRepository()
    repo.write({ '01': [0] })
    const first = repo.read()
    expect(first['01']).toEqual([0])
    expect(repo.read()).toBe(first)
  })

  it('깨진 JSON 은 빈 상태로 처리', () => {
    localStorage.setItem('react-quest:progress:v1', '{broken')
    expect(createLocalStorageRepository().read()).toEqual({})
  })

  it('변경 시 구독자에게 알린다', () => {
    const repo = createLocalStorageRepository()
    const listener = vi.fn()
    const off = repo.subscribe(listener)
    repo.write({ '01': [0] })
    expect(listener).toHaveBeenCalledTimes(1)
    off()
    repo.write({})
    expect(listener).toHaveBeenCalledTimes(1)
  })
})
