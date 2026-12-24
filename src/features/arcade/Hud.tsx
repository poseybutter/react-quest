import { useProgress } from '@features/progress/useProgress'
import styles from './arcade.module.css'

const pad = (n: number) => String(n).padStart(2, '0')

export interface CatalogItem {
  id: string
  /** 완료 기준 개수 (미구현 스테이지는 0) */
  criteria: number
}

/** 상단 HUD. 점수·순위 대신 "내가 깬 스테이지 수"만 보여준다 (비교·경쟁 요소 없음) */
export function Hud({ catalog }: { catalog: readonly CatalogItem[] }) {
  const { isCleared } = useProgress()
  const cleared = catalog.filter((c) => c.criteria > 0 && isCleared(c.id, c.criteria)).length

  return (
    <header className={styles.hud}>
      <div>
        <div className={styles.hudLabel}>CLEAR</div>
        <div className={styles.hudValue}>
          {pad(cleared)}/{pad(catalog.length)}
        </div>
      </div>
      <div className={styles.hudCenter}>
        <div className={styles.hudLabel}>REACT QUEST</div>
        <div className={styles.hudValue}>SEASON 01</div>
      </div>
      <div>
        <div className={styles.hudLabel}>READY</div>
        <div className={`${styles.hudValue} blink`}>PRESS START</div>
      </div>
    </header>
  )
}
