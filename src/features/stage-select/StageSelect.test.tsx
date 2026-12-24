import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { slots as allSlots } from '@stages/registry'
import { moveIndex } from './moveIndex'
import { STAGE_ICONS } from './stageIcons'
import { StageSelect } from './StageSelect'
import type { SlotSummary } from './types'

describe('StageSelect', () => {
  const slots: SlotSummary[] = [
    { id: '01', topic: 'a', title: '첫 번째', minutes: 10, criteria: 3 },
    { id: '02', topic: 'b', title: '두 번째', minutes: 10, criteria: 2 },
    { id: '03', topic: 'c', title: '세 번째', minutes: 10, criteria: 0 },
  ]
  const save = (value: object) => localStorage.setItem('react-quest:progress:v1', JSON.stringify(value))
  const preview = () => screen.getByRole('heading', { level: 2 })

  it('구현된 칸은 링크, 아닌 칸은 준비 중 버튼', () => {
    render(<StageSelect slots={slots} />)
    expect(screen.getByRole('link', { name: /STAGE 01/ })).toHaveAttribute('href', '/stage/01/')
    expect(screen.queryByRole('link', { name: /STAGE 03/ })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /STAGE 03.*준비 중/ })).toHaveAttribute('aria-disabled', 'true')
  })

  it('저장된 체크 기록으로 CLEAR 수와 완료 기준을 보여주고, 못 깬 첫 스테이지를 가리킨다', () => {
    save({ '01': [0, 1, 2], '02': [1] })
    render(<StageSelect slots={slots} />)
    expect(screen.getByText('01/03')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'STAGE 01 첫 번째 (클리어)' })).toBeInTheDocument()
    expect(preview()).toHaveTextContent('두 번째')
    expect(screen.getByText('완료 기준 1/2')).toBeInTheDocument()
  })

  it('방향키로 커서를 옮기면 미리보기가 바뀐다', async () => {
    render(<StageSelect slots={slots} />)
    await userEvent.keyboard('{ArrowRight}')
    expect(preview()).toHaveTextContent('두 번째')
    expect(screen.getByRole('link', { name: /STAGE 02/ })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByText('COMING SOON')).toBeInTheDocument()
  })

  it('Enter: START 연출 뒤 스테이지 페이지로 한 번만 이동한다', async () => {
    const navigate = vi.fn()
    render(<StageSelect slots={slots} navigate={navigate} />)
    await userEvent.keyboard('{ArrowRight}{Enter}{Enter}')
    expect(screen.getByRole('status')).toHaveTextContent('START!')
    await waitFor(() => expect(navigate).toHaveBeenCalledWith('/stage/02/'), { timeout: 2000 })
    expect(navigate).toHaveBeenCalledTimes(1)
  })

  it('준비 중인 칸은 입장하지 않는다', async () => {
    const navigate = vi.fn()
    render(<StageSelect slots={slots} navigate={navigate} />)
    await userEvent.click(screen.getByRole('button', { name: /STAGE 03/ }))
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(navigate).not.toHaveBeenCalled()
  })

  it('터치: 첫 탭은 미리보기, 한 번 더 탭하면 입장', async () => {
    render(<StageSelect slots={slots} navigate={vi.fn()} />)
    const user = userEvent.setup()
    const cell = screen.getByRole('link', { name: /STAGE 02/ })
    await user.pointer({ keys: '[TouchA]', target: cell })
    expect(preview()).toHaveTextContent('두 번째')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    await user.pointer({ keys: '[TouchA]', target: cell })
    expect(screen.getByRole('status')).toHaveTextContent('START!')
  })
})

describe('moveIndex (7열 14칸)', () => {
  it('좌우는 끝에서 돌고, 위아래는 칸이 없으면 제자리', () => {
    expect(moveIndex(0, 'ArrowLeft', 7, 14)).toBe(13)
    expect(moveIndex(13, 'ArrowRight', 7, 14)).toBe(0)
    expect(moveIndex(3, 'ArrowDown', 7, 14)).toBe(10)
    expect(moveIndex(3, 'ArrowUp', 7, 14)).toBe(3)
    expect(moveIndex(3, 'a', 7, 14)).toBeUndefined()
  })
})

describe('stageIcons', () => {
  it('로드맵의 모든 스테이지에 가로 12칸 아이콘이 있다', () => {
    for (const { id } of allSlots) {
      expect(STAGE_ICONS[id], id).toBeDefined()
      expect(STAGE_ICONS[id].rows.every((r) => r.length === 12), id).toBe(true)
    }
  })
})
