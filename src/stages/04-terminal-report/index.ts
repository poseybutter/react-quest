import { defineStage } from '../types'
import mainSrc from './main.js?raw'
import progressSrc from './progress.js?raw'
import implementation from './implementation.md?raw'
import testResult from './test-result.md?raw'

export default defineStage({
  meta: {
    id: '04',
    topic: 'Node.js 기초',
    title: '터미널에서 진도표 출력하기',
    minutes: 20,
    criteria: [
      'progress.js의 계산 함수를 main.js에서 불러와요.',
      'npm run report를 실행하면 두 팀의 이름과 수강률이 나와요.',
      '모듈 코드, 실행 스크립트와 출력 예시를 남겼어요.',
    ],
  },
  sources: [
    { name: 'progress.js', code: progressSrc, language: 'js' },
    { name: 'main.js', code: mainSrc, language: 'js' },
  ],
  answer: { implementation, testResult },
})
