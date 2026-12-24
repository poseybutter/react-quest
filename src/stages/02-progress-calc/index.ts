import { defineStage } from '../types'
import calcProgressSrc from './calcProgress.js?raw'
import cliSrc from './cli.js?raw'
import submission from './submission.md?raw'

export default defineStage({
  meta: {
    id: '02',
    topic: '자바스크립트 기본',
    title: '수강률 계산기 만들기',
    summary: '완료한 섹션 수와 전체 섹션 수를 받아 수강률을 소수점 첫째 자리까지 표시하는 함수를 작성해 보세요.',
    minutes: 15,
    criteria: [
      '5개를 완료하고 전체가 14개일 때 35.7%를 표시해요.',
      '전체가 0개일 때는 ‘계산 불가’를 표시해요.',
      '함수 코드와 두 입력의 실행 결과를 함께 남겼어요.',
    ],
  },
  sources: [
    { name: 'calcProgress.js', code: calcProgressSrc, language: 'js' },
    { name: 'cli.js', code: cliSrc, language: 'js' },
  ],
  submission,
})
