import { defineStage } from '../types'
import appSrc from './App.jsx?raw'
import appCss from './App.css?raw'
import headerSrc from './Header.jsx?raw'
import implementation from './implementation.md?raw'
import testResult from './test-result.md?raw'
import todayGoalSrc from './TodayGoal.jsx?raw'

export default defineStage({
  meta: {
    id: '05',
    topic: 'React.js 개론',
    title: '학습 홈 화면 조립하기',
    minutes: 20,
    criteria: [
      '개발 서버에서 기본 화면을 학습 홈으로 바꿨어요.',
      '팀 이름은 Header, 오늘의 목표는 TodayGoal 컴포넌트로 나눴어요.',
      'App에서 두 컴포넌트를 조합한 코드와 실행 방법을 남겼어요.',
    ],
  },
  sources: [
    { name: 'App.jsx', code: appSrc, language: 'jsx' },
    { name: 'Header.jsx', code: headerSrc, language: 'jsx' },
    { name: 'TodayGoal.jsx', code: todayGoalSrc, language: 'jsx' },
    { name: 'App.css', code: appCss, language: 'css' },
  ],
  answer: { implementation, testResult },
})
