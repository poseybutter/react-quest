import styles from './arcade.module.css'

const pad = (n: number) => String(n).padStart(2, '0')

interface HudProps {
  cleared: number
  total: number
}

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
