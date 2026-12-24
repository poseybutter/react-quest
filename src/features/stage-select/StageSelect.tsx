import { useProgress } from '@features/progress/useProgress'
import { withBase } from '@shared/lib/url'
import { StageCell } from './StageCell'
import { StagePreview } from './StagePreview'
import styles from './StageSelect.module.css'
import { StartOverlay } from './StartOverlay'
import { isReady, type SlotSummary } from './types'
import { useStageCursor } from './useStageCursor'

interface StageSelectProps {
  slots: readonly SlotSummary[]
  /** 페이지 이동 방법 (테스트에서 교체) */
  navigate?: (url: string) => void
}

const pad = (n: number) => String(n).padStart(2, '0')
const goTo = (url: string) => window.location.assign(url)

/** 스테이지 선택 화면: 1P 커서로 고르고 START 로 입장 */
export function StageSelect({ slots, navigate = goTo }: StageSelectProps) {
  const { state, isCleared } = useProgress()
  const cleared = (s: SlotSummary) => isCleared(s.id, s.criteria)

  // 처음에는 "아직 못 깬 첫 스테이지"를 가리킨다
  const nextUp = slots.findIndex((s) => isReady(s) && !cleared(s))
  const cursor = useStageCursor({ slots, initialIndex: Math.max(0, nextUp), navigate })
  const slot = slots[cursor.current]
  const checked = (state[slot.id] ?? []).filter((i) => i < slot.criteria).length

  return (
    <div className={styles.screen}>
      <header className={styles.top}>
        <a href={withBase('/')} className={styles.home}>
          ◁ HOME
        </a>
        <p className={styles.count}>
          CLEAR <b>{pad(slots.filter(cleared).length)}/{pad(slots.length)}</b>
        </p>
      </header>

      <main className={styles.main}>
        <h1 className={styles.title}>SELECT YOUR STAGE</h1>
        <StagePreview slot={slot} checked={checked} onStart={cursor.onStart} />
        <ul ref={cursor.listRef} className={styles.grid} aria-label="스테이지 목록">
          {slots.map((s, i) => (
            <li key={s.id}>
              <StageCell slot={s} cleared={cleared(s)} cursorProps={cursor.cellProps(i)} />
            </li>
          ))}
        </ul>
      </main>

      <footer className={styles.help}>
        <p className={styles.keys}>
          <kbd>←↑↓→</kbd> 이동 <kbd>ENTER</kbd> 선택
        </p>
        <p className={styles.tap}>칸을 누르면 미리보기, START로 입장</p>
      </footer>

      <StartOverlay slot={cursor.starting} />
    </div>
  )
}
