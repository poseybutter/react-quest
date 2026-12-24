import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DemoScreen } from './DemoScreen'
import { demoIds } from './loadDemo'
import { Joystick } from './Joystick'
import { StageCabinet } from './StageCabinet'

const mascot = { url: 'data:,', w: 1, h: 1 }

describe('StageCabinet', () => {
  it('제목과 결과물, 조이스틱, 목록 링크를 보여준다', () => {
    render(
      <StageCabinet id="02" title="제목" stick="조이스틱" mascot={mascot}>
        결과물
      </StageCabinet>,
    )
    expect(screen.getByRole('heading', { level: 1, name: '제목' })).toBeInTheDocument()
    expect(screen.getByText('결과물')).toBeInTheDocument()
    expect(screen.getByText(/조이스틱/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '목록' })).toHaveAttribute('href', '/stages/')
  })
})

describe('Joystick', () => {
  const tilt = (root: HTMLElement) => root.querySelector('[data-tilt]')?.getAttribute('data-tilt')

  it('이전·다음 링크를 보여주고, 끝에서는 링크가 없다', () => {
    render(<Joystick next="/stage/02/" />)
    expect(screen.queryByRole('link', { name: '이전 스테이지' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: '다음 스테이지' })).toHaveAttribute('href', '/stage/02/')
  })

  it('방향키를 누르면 그쪽으로 기운 뒤 한 번만 이동한다', async () => {
    const navigate = vi.fn()
    const { container } = render(<Joystick prev="/stage/01/" next="/stage/03/" navigate={navigate} />)
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    expect(tilt(container)).toBe('next')
    expect(navigate).not.toHaveBeenCalled()
    await waitFor(() => expect(navigate).toHaveBeenCalledWith('/stage/03/'))
    expect(navigate).toHaveBeenCalledTimes(1)
  })

  it('갈 곳이 없으면 기울었다가 제자리로 돌아온다', async () => {
    const navigate = vi.fn()
    const { container } = render(<Joystick next="/stage/02/" navigate={navigate} />)
    await userEvent.keyboard('{ArrowLeft}')
    expect(tilt(container)).toBe('prev')
    await waitFor(() => expect(tilt(container)).toBeUndefined())
    expect(navigate).not.toHaveBeenCalled()
  })

  it('이동 전에 페이지를 떠나면 예약된 이동을 취소한다', async () => {
    const navigate = vi.fn()
    const { container } = render(<Joystick next="/stage/02/" navigate={navigate} />)
    await userEvent.keyboard('{ArrowRight}')
    act(() => void window.dispatchEvent(new Event('pagehide')))
    expect(tilt(container)).toBeUndefined()
    await new Promise((r) => setTimeout(r, 300))
    expect(navigate).not.toHaveBeenCalled()
  })

  it('입력창에서는 방향키를 가로채지 않는다', async () => {
    const { container } = render(
      <>
        <input aria-label="값" />
        <Joystick next="/stage/02/" navigate={vi.fn()} />
      </>,
    )
    await userEvent.type(screen.getByLabelText('값'), '{ArrowRight}')
    expect(tilt(container)).toBeUndefined()
  })
})

describe('DemoScreen', () => {
  it('Demo.tsx 가 있는 스테이지 id 를 자동으로 찾는다', () => {
    expect([...demoIds].sort()).toEqual(['01', '02', '03', '04', '05'])
  })

  it('STAGE 02: 값을 바꾸면 수강률이 바로 바뀐다', async () => {
    render(<DemoScreen id="02" />)
    expect(await screen.findByText('35.7%')).toBeInTheDocument()
    await userEvent.clear(screen.getByLabelText('전체'))
    expect(screen.getByText('계산 불가')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('전체'), '10')
    expect(screen.getByText('50.0%')).toBeInTheDocument()
  })

  it('STAGE 03: 열리자마자 실행 결과가 나온다', async () => {
    render(<DemoScreen id="03" />)
    expect(await screen.findByText(/성공: 자바스크립트 기본, 자바스크립트 심화/)).toHaveTextContent('실패: 기록을 불러올 수 없어요')
  })
})
