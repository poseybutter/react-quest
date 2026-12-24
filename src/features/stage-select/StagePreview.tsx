import type { CSSProperties, MouseEvent } from 'react'
import { StageIcon } from './StageIcon'
import { getStageIcon } from './stageIcons'
import styles from './StagePreview.module.css'
import { isReady, type SlotSummary } from './types'
import { stageUrl } from './useStageCursor'

interface StagePreviewProps {
  slot: SlotSummary
  /** 체크한 완료 기준 수 */
  checked: number
  onStart: (e: MouseEvent) => void
}

/** 커서가 가리키는 스테이지의 큰 미리보기 + START */
export function StagePreview({ slot, checked, onStart }: StagePreviewProps) {
  const ready = isReady(slot)
  const tint = ready ? getStageIcon(slot.id).tint : undefined

  return (
    <section className={styles.view} aria-label="선택한 스테이지">
      <div key={slot.id} className={styles.art} style={{ '--tint': tint } as CSSProperties} aria-hidden="true">
        <StageIcon id={slot.id} />
      </div>
      <div className={styles.info}>
        <p className={styles.no}>STAGE {slot.id}</p>
        <h2 className={styles.name}>{slot.title}</h2>
        <p className={styles.sub}>
          {slot.topic} · {slot.minutes}분
        </p>
        {ready ? (
          <>
            <p className={styles.gauge}>
              {Array.from({ length: slot.criteria }, (_, i) => (
                <i key={i} data-on={i < checked || undefined} aria-hidden="true" />
              ))}
              <span>
                완료 기준 {checked}/{slot.criteria}
              </span>
            </p>
            <a href={stageUrl(slot.id)} className={styles.start} onClick={onStart}>
              START
            </a>
          </>
        ) : (
          <>
            <p className={styles.gauge}>아직 준비 중인 스테이지예요</p>
            <span className={styles.start} data-locked="true">
              COMING SOON
            </span>
          </>
        )}
      </div>
    </section>
  )
}
