import html from './index.html?raw'
import stage from './index'

describe('STAGE 01 · 나의 React 학습 목표 세우기', () => {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const items = (id: string) => [...doc.querySelectorAll(`#${id} li`)].map((li) => (li.textContent ?? '').replace(/\s+/g, ' ').trim())
  const expectWritten = (id: string) => {
    expect(items(id)).not.toHaveLength(0)
    expect(items(id)).not.toContain('')
  }

  it(stage.meta.criteria[0], () => {
    expectWritten('improve')
  })

  it(stage.meta.criteria[1], () => {
    expectWritten('build')
  })

  it(stage.meta.criteria[2], () => {
    expectWritten('goal')
    expectWritten('plan')
  })

  it('화면의 내용이 제출용 글에 모두 있다', () => {
    for (const text of ['improve', 'build', 'goal', 'plan'].flatMap(items)) {
      expect(stage.answer.implementation).toContain(text)
    }
  })
})
