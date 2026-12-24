import html from './index.html?raw'
import stage from './index'

describe('STAGE 01 · 나의 React 학습 목표 세우기', () => {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const items = (id: string) => [...doc.querySelectorAll(`#${id} li`)].map((li) => (li.textContent ?? '').replace(/\s+/g, ' ').trim())

  it(stage.meta.criteria[0], () => {
    expect(items('improve').length).toBeGreaterThanOrEqual(1)
  })

  it(stage.meta.criteria[1], () => {
    expect(items('build').length).toBeGreaterThanOrEqual(1)
  })

  it(stage.meta.criteria[2], () => {
    expect(items('goal').length).toBeGreaterThanOrEqual(1)
    expect(items('plan').length).toBeGreaterThanOrEqual(1)
  })

  it('화면의 내용이 제출용 글에 모두 있다', () => {
    for (const text of ['improve', 'build', 'goal', 'plan'].flatMap(items)) {
      expect(stage.answer.implementation).toContain(text)
    }
  })
})
