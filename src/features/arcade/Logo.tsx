import { getSprites } from './sprites'
import styles from './arcade.module.css'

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
