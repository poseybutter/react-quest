import { defineStage } from '../types'
import implementation from './implementation.md?raw'
import html from './index.html?raw'
import testResult from './test-result.md?raw'

export default defineStage({
  meta: {
    id: '01',
    topic: '들어가며',
    title: '나의 React 학습 목표 세우기',
    minutes: 10,
    criteria: [
      '현재 업무에서 불편하거나 개선하고 싶은 부분을 한 가지 이상 작성했어요.',
      'React로 만들고 싶은 화면이나 기능을 구체적으로 설명했어요.',
      '수강 후 달성할 목표와 학습 계획을 작성했어요.',
    ],
  },
  sources: [{ name: 'index.html', code: html, language: 'html' }],
  answer: { implementation, testResult },
})
