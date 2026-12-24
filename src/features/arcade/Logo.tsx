import { getSprites } from './sprites'
import styles from './arcade.module.css'

/** REACT QUEST 로고 (구름 + 외곽선 텍스트). 크기는 CSS 만으로 화면 폭에 맞춰 줄어든다 */
export function Logo() {
  const { cloud } = getSprites()

  return (
    <div className={styles.logo}>
      <img src={cloud.url} alt="" aria-hidden="true" draggable={false} className={styles.cloud} />
      <h1 className={styles.logoText}>
        <span className={styles.logoLine1}>REACT</span>
        <span className={styles.logoLine2}>QUEST</span>
      </h1>
    </div>
  )
}
