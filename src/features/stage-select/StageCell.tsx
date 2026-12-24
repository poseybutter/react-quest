import type { CSSProperties } from 'react'
import styles from './StageCell.module.css'
import { StageIcon } from './StageIcon'
import { getStageIcon } from './stageIcons'
import { isReady, type SlotSummary } from './types'
import { stageUrl, type StageCursor } from './useStageCursor'

interface StageCellProps {
  slot: SlotSummary
  cleared: boolean
  cursorProps: ReturnType<StageCursor['cellProps']>
}

/** 선택 칸: 구현된 스테이지는 링크, 준비 중이면 비활성 버튼 */
export function StageCell({ slot, cleared, cursorProps }: StageCellProps) {
  const body = (
    <>
      <StageIcon id={slot.id} />
      <b className={styles.id}>{slot.id}</b>
    </>
  )

  if (!isReady(slot)) {
    return (
      <button
        {...cursorProps}
        type="button"
        className={styles.cell}
        data-locked="true"
        aria-disabled="true"
        aria-label={`STAGE ${slot.id} ${slot.title} (준비 중)`}
      >
        {body}
      </button>
    )
  }

  return (
    <a
      {...cursorProps}
      href={stageUrl(slot.id)}
      className={styles.cell}
      style={{ '--tint': getStageIcon(slot.id).tint } as CSSProperties}
      aria-label={`STAGE ${slot.id} ${slot.title}${cleared ? ' (클리어)' : ''}`}
    >
      {body}
      {cleared && <em className={styles.stamp}>CLEAR</em>}
    </a>
  )
}
