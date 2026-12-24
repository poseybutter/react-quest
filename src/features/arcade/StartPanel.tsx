import { Chip } from '@shared/ui/Chip'
import { DPad } from '@shared/ui/DPad'
import { PixelButton } from '@shared/ui/PixelButton'
import styles from './arcade.module.css'

/** 시작 화면의 "1 PLAYER" 영역 (정적 — 자바스크립트 없이 렌더) */
export function StartPanel() {
  return (
    <section aria-label="게임 시작" className={styles.panelWrap}>
      <h2 className={styles.boxTitle}>- 1 PLAYER -</h2>
      <div className={styles.startRow}>
        <PixelButton to="/stages/" className={styles.startBtn} aria-label="START — 스테이지 선택으로 이동">
          <span className={styles.startLabel}>
            <DPad />
            START
            <Chip>1P</Chip>
          </span>
        </PixelButton>
      </div>
      <p className={styles.info}>
        <span className={styles.infoTag}>INFO</span>
        React Quest 실습 풀이 모음이에요. 스테이지별로 과제·풀이·실행 결과를 볼 수 있어요.
      </p>
    </section>
  )
}
