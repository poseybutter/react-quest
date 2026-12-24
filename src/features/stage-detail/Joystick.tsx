import { useEffect, useRef, useState } from 'react'
import { withBase } from '@shared/lib/url'
import styles from './Joystick.module.css'

const TILT_MS = 180

type Side = 'prev' | 'next'

interface JoystickProps {
  prev?: string
  next?: string
  /** 테스트용 교체 지점 */
  navigate?: (url: string) => void
}

const goTo = (url: string) => window.location.assign(url)

export function Joystick({ prev, next, navigate = goTo }: JoystickProps) {
  const [tilt, setTilt] = useState<Side>()
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      // 결과물 입력창의 방향키 보존
      if ((e.target as Element | null)?.closest?.('input,textarea,select')) return
      e.preventDefault()
      if (timer.current) return
      const side: Side = e.key === 'ArrowLeft' ? 'prev' : 'next'
      const to = side === 'prev' ? prev : next
      setTilt(side)
      timer.current = window.setTimeout(() => {
        timer.current = undefined
        if (to) navigate(withBase(to))
        else setTilt(undefined)
      }, TILT_MS)
    }
    // 뒤로 가기 복원 시 재이동 방지
    const reset = () => {
      window.clearTimeout(timer.current)
      timer.current = undefined
      setTilt(undefined)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('pagehide', reset)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pagehide', reset)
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
