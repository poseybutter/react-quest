import { withBase } from '@shared/lib/url'
import styles from './arcade.module.css'

export function StartPanel() {
  return (
    <>
      <a href={withBase('/stages/')} className={styles.press}>
        <span className="blink">PRESS START</span>
      </a>
      <p className={styles.info}>React 실습 14단계 결과물 모음</p>
    </>
  )
}
