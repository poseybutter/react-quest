import { StageIcon } from './StageIcon'
import styles from './StartOverlay.module.css'
import type { SlotSummary } from './types'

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
