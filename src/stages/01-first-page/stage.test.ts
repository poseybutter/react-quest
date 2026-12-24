import html from './index.html?raw'
import stage from './index'

describe('STAGE 01 · 첫 학습 페이지 열기', () => {
  const doc = new DOMParser().parseFromString(html, 'text/html')

  it(stage.meta.criteria[0], () => {
    expect(doc.querySelector('h1')?.textContent?.trim()).toBeTruthy()
    expect(doc.querySelector('p')?.textContent).toContain('학습 목표')
  })

  it(stage.meta.criteria[1], () => {
    expect(doc.title).toBeTruthy()
    expect(doc.querySelector('h1')).not.toBeNull()
  })

  it(stage.meta.criteria[2], () => {
    expect(stage.answer.implementation).toContain('실행 방법')
    expect(stage.sources[0].code).toContain('<!DOCTYPE html>')
  })
})
