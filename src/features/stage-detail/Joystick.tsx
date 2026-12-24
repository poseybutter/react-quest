import { useEffect, useRef, useState } from 'react'
import { withBase } from '@shared/lib/url'
import styles from './Joystick.module.css'

/** 조이스틱이 기우는 모습을 보여준 뒤 이동하기까지의 시간 */
const TILT_MS = 180

type Side = 'prev' | 'next'

interface JoystickProps {
  /** 이전·다음 스테이지 경로 (끝이면 undefined) */
  prev?: string
  next?: string
  /** 페이지 이동 방법 (테스트에서 교체) */
  navigate?: (url: string) => void
}

const goTo = (url: string) => window.location.assign(url)

/** 이전·다음 스테이지로 넘기는 조이스틱. 화살표 클릭과 키보드 ←/→ 모두 그쪽으로 기운다 */
export function Joystick({ prev, next, navigate = goTo }: JoystickProps) {
  const [tilt, setTilt] = useState<Side>()
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      // 결과물 안의 입력창에서는 방향키를 가로채지 않는다
      if ((e.target as Element | null)?.closest?.('input,textarea,select')) return
      e.preventDefault()
      if (timer.current) return
      const side: Side = e.key === 'ArrowLeft' ? 'prev' : 'next'
      const to = side === 'prev' ? prev : next
      setTilt(side)
      timer.current = window.setTimeout(() => {
        timer.current = undefined
        if (to) navigate(withBase(to))
        else setTilt(undefined) // 끝이면 기울었다가 제자리로
      }, TILT_MS)
    }
    // 뒤로 가기로 돌아왔을 때(bfcache) 기운 채로 남지 않게 한다
    const reset = () => setTilt(undefined)

    window.addEventListener('keydown', onKey)
    window.addEventListener('pageshow', reset)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pageshow', reset)
      window.clearTimeout(timer.current)
      timer.current = undefined
    }
  }, [prev, next, navigate])

  return (
    <div className={styles.stick}>
      <Arrow side="prev" to={prev} label="이전 스테이지" onPress={setTilt}>
        ◀
      </Arrow>
      <span className={styles.joy} data-tilt={tilt} aria-hidden="true">
        <i />
      </span>
      <Arrow side="next" to={next} label="다음 스테이지" onPress={setTilt}>
        ▶
      </Arrow>
    </div>
  )
}

interface ArrowProps {
  side: Side
  to?: string
  label: string
  onPress: (side: Side) => void
  children: string
}

function Arrow({ side, to, label, onPress, children }: ArrowProps) {
  if (!to) {
    return (
      <span className={styles.arrow} data-off="true" aria-hidden="true">
        {children}
      </span>
    )
  }
  return (
    <a href={withBase(to)} aria-label={label} className={`${styles.arrow} ${styles[side]}`} onClick={() => onPress(side)}>
      {children}
    </a>
  )
}
