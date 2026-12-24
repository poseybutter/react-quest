import styles from './ui.module.css'

/** 장식용 십자키 (시안의 START 버튼 아이콘) */
export function DPad() {
  return (
    <span className={styles.dpad} aria-hidden="true">
      <span className={styles.dkey} style={{ gridColumn: 2 }}>
        <span className={`${styles.tri} ${styles.up}`} />
      </span>
      <span className={styles.dkey} style={{ gridColumn: 1, gridRow: 2 }}>
        <span className={`${styles.tri} ${styles.left}`} />
      </span>
      <span className={styles.dkey} style={{ gridColumn: 2, gridRow: 2 }}>
        <span className={`${styles.tri} ${styles.down}`} />
      </span>
      <span className={`${styles.dkey} ${styles.dkeyAccent}`} style={{ gridColumn: 3, gridRow: 2 }}>
        <span className={`${styles.tri} ${styles.right}`} />
      </span>
    </span>
  )
}
