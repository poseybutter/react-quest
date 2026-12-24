import { defineStage } from '../types'
import html from './index.html?raw'
import submission from './submission.md?raw'

export default defineStage({
  meta: {
    id: '01',
    topic: '시작',
    title: '첫 학습 페이지 열기',
    summary: '이번 과정에서 만들고 싶은 화면을 정하고, 그 목표를 담은 HTML 페이지를 로컬에서 실행해 보세요.',
    minutes: 10,
    criteria: [
      'index.html에 제목과 학습 목표 한 줄을 넣었어요.',
      '제목을 바꾸고 저장한 뒤 브라우저에서 변화를 확인했어요.',
      '작성한 HTML과 실행 방법을 글이나 링크로 남겼어요.',
    ],
  },
  sources: [{ name: 'index.html', code: html, language: 'html' }],
  submission,
})
