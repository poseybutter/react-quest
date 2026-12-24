import { render, screen } from '@testing-library/react'
import App from './App.jsx'
import Header from './Header.jsx'
import TodayGoal from './TodayGoal.jsx'
import appSrc from './App.jsx?raw'
import stage from './index'

describe('STAGE 05 · 학습 홈 화면 조립하기', () => {
  it(stage.meta.criteria[0], () => {
    render(<App />)
    // Vite 기본 템플릿(로고·카운터)이 아니라 학습 홈이 보인다
    expect(screen.getByRole('heading', { level: 1, name: '예시 팀 A' })).toBeInTheDocument()
    expect(screen.getByText('React Quest 학습 홈')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /count is/i })).not.toBeInTheDocument()
  })

  it(stage.meta.criteria[1], () => {
    const { unmount } = render(<Header teamName="테스트 팀" />)
    expect(screen.getByRole('heading', { level: 1, name: '테스트 팀' })).toBeInTheDocument()
    unmount()

    render(<TodayGoal goal="props 연습" />)
    expect(screen.getByRole('heading', { level: 2, name: '오늘의 학습 목표' })).toBeInTheDocument()
    expect(screen.getByText('props 연습')).toBeInTheDocument()
  })

  it(stage.meta.criteria[2], () => {
    expect(appSrc).toMatch(/<Header /)
    expect(appSrc).toMatch(/<TodayGoal /)
    expect(stage.answer.implementation).toContain('npm run dev')
  })
})
