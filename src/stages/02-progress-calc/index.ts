import { defineStage } from '../types'
import calcProgressSrc from './calcProgress.js?raw'
import cliSrc from './cli.js?raw'
import implementation from './implementation.md?raw'
import htmlSrc from './index.html?raw'
import mainSrc from './main.js?raw'
import testResult from './test-result.md?raw'

export default defineStage({
  meta: {
    id: '02',
    topic: '자바스크립트 기본',
    title: '수강률 계산기 만들기',
    minutes: 15,
    criteria: [
      '전체 14개 중 5개를 완료하면 35.7%가 나와요.',
      '전체 섹션 수가 0이면 ‘계산 불가’가 나와요.',
      '계산 함수를 작성하고 정상 입력과 예외 입력의 실행 결과를 남겼어요.',
    ],
  },
  sources: [
    { name: 'calcProgress.js', code: calcProgressSrc, language: 'js' },
    { name: 'main.js', code: mainSrc, language: 'js' },
    { name: 'index.html', code: htmlSrc, language: 'html' },
    { name: 'cli.js', code: cliSrc, language: 'js' },
  ],
  answer: { implementation, testResult },
})
