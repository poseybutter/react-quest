import html from './index.html?raw'
import stage from './index'

// 완료 기준 순서 = 테스트 순서
describe('STAGE 01 · 첫 학습 페이지 열기', () => {
  const doc = new DOMParser().parseFromString(html, 'text/html')

  it(stage.meta.criteria[0], () => {
    expect(doc.querySelector('h1')?.textContent?.trim()).toBeTruthy()
    expect(doc.querySelector('p')?.textContent).toContain('학습 목표')
  })

  it(stage.meta.criteria[1], () => {
    // 제목을 바꾸면 <title> 과 <h1> 이 함께 바뀔 수 있는 구조 (둘 다 존재)
    expect(doc.title).toBeTruthy()
    expect(doc.querySelector('h1')).not.toBeNull()
  })

  it(stage.meta.criteria[2], () => {
    expect(stage.answer.implementation).toContain('실행 방법')
    expect(stage.sources[0].code).toContain('<!DOCTYPE html>')
  })
})
