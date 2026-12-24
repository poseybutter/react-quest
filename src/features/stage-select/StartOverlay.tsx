import { StageIcon } from './StageIcon'
import styles from './StartOverlay.module.css'
import type { SlotSummary } from './types'

/** 입장 직전 화면을 가로지르는 "STAGE 05 START!" 띠 */
export function StartOverlay({ slot }: { slot?: SlotSummary }) {
  return (
    <div className={styles.ready} data-on={Boolean(slot) || undefined} role="status">
      {slot && (
        <>
          <StageIcon id={slot.id} />
          <strong>
            STAGE {slot.id}
            <br />
            START!
          </strong>
          <p>{slot.title}</p>
        </>
      )}
    </div>
  )
}
