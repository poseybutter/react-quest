import styles from './arcade.module.css'

const pad = (n: number) => String(n).padStart(2, '0')

interface HudProps {
  /** 결과물이 올라온 스테이지 수 */
  cleared: number
  total: number
}

/** 상단 HUD. 점수·순위 대신 "완료한 스테이지 수"만 보여준다 (비교·경쟁 요소 없음) */
export function Hud({ cleared, total }: HudProps) {
  return (
    <header className={styles.hud}>
      <div>
        <div className={styles.hudLabel}>CLEAR</div>
        <div className={styles.hudValue}>
          {pad(cleared)}/{pad(total)}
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
