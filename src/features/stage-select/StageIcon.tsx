import { getStageIcon } from './stageIcons'
import styles from './StageIcon.module.css'

export function StageIcon({ id }: { id: string }) {
  const { sprite } = getStageIcon(id)
  return <img src={sprite.url} alt="" draggable={false} className={styles.icon} style={{ aspectRatio: `${sprite.w} / ${sprite.h}` }} />
}
