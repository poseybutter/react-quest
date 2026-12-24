import { defineStage } from '../types'
import cliSrc from './cli.js?raw'
import solutionSrc from './solution.js?raw'
import submission from './submission.md?raw'

export default defineStage({
  meta: {
    id: '03',
    topic: '자바스크립트 심화',
    title: '남은 섹션만 골라내기',
    summary: '수강 기록을 불러오는 함수를 모의 데이터로 만들고, 아직 듣지 않은 섹션의 제목만 뽑아 보세요.',
    minutes: 25,
    criteria: [
      '섹션 3개 중 1개를 완료로 설정하고, 남은 제목 2개를 filter와 map으로 추렸어요.',
      'Promise가 실패하면 ‘기록을 불러올 수 없어요’를 표시해요.',
      '원본 배열을 유지한 코드와 성공·실패 결과를 남겼어요.',
    ],
  },
  sources: [
    { name: 'solution.js', code: solutionSrc, language: 'js' },
    { name: 'cli.js', code: cliSrc, language: 'js' },
  ],
  submission,
})
