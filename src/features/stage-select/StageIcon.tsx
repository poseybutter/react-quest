import { getStageIcon } from './stageIcons'
import styles from './StageIcon.module.css'

/** 스테이지 도트 아이콘 (장식). 크기는 부모 CSS 가 정한다 */
export function StageIcon({ id }: { id: string }) {
  const { sprite } = getStageIcon(id)
  return <img src={sprite.url} alt="" draggable={false} className={styles.icon} style={{ aspectRatio: `${sprite.w} / ${sprite.h}` }} />
}
