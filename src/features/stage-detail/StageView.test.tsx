import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { demoIds } from './loadDemo'
import { StageView } from './StageView'
import { stages } from '@stages/registry'

const stage01 = stages.find((s) => s.meta.id === '01')!

describe('StageView', () => {
  it('완료 기준을 체크하면 진행도가 올라간다', async () => {
    render(<StageView stage={{ ...stage01, hasDemo: false }} />)
    const boxes = screen.getAllByRole('checkbox')
    await userEvent.click(boxes[0])
    expect(boxes[0]).toBeChecked()
    expect(screen.getByText('1/3')).toBeInTheDocument()
  })

  it('탭: 과제 · 풀이 · 제출 문구 (데모 없으면 실행 탭 숨김)', () => {
    render(<StageView stage={{ ...stage01, hasDemo: false }} />)
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['과제', '풀이', '제출 문구'])
  })

  it('데모가 있으면 실행 탭이 생긴다', () => {
    render(<StageView stage={{ ...stage01, hasDemo: true }} />)
    expect(screen.getByRole('tab', { name: '실행' })).toBeInTheDocument()
  })
})

describe('loadDemo', () => {
  it('Demo.tsx 가 있는 스테이지 id 를 자동으로 찾는다', () => {
    expect([...demoIds].sort()).toEqual(['01', '02', '03', '04', '05'])
  })
})
