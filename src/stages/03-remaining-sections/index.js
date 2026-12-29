import { defineStage } from '../types'
import cliSrc from './cli.js?raw'
import solutionSrc from './solution.js?raw'
import implementation from './implementation.md?raw'
import testResult from './test-result.md?raw'

export default defineStage({
  meta: {
    id: '03',
    topic: '자바스크립트 심화',
    title: '남은 섹션만 골라내기',
    minutes: 25,
    criteria: [
      '섹션 3개 중 1개를 완료로 설정하고 filter와 map으로 남은 제목 2개를 추렸어요.',
      'Promise가 실패하면 ‘기록을 불러올 수 없어요’가 표시돼요.',
      '원본 배열을 유지하고 성공과 실패 각각의 실행 결과를 남겼어요.',
    ],
  },
  sources: [
    { name: 'solution.js', code: solutionSrc, language: 'js' },
    { name: 'cli.js', code: cliSrc, language: 'js' },
  ],
  answer: { implementation, testResult },
})
