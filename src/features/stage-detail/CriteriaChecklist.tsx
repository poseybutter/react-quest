import { useProgress } from '@features/progress/useProgress'
import type { StageMeta } from '@stages/types'
import styles from './stage.module.css'

/** 완료 기준 체크리스트 — 체크 상태는 브라우저에 저장되고, 모두 체크하면 CLEAR */
export function CriteriaChecklist({ meta }: { meta: StageMeta }) {
  const { state, toggle, isCleared } = useProgress()
  const checked = state[meta.id] ?? []
  const cleared = isCleared(meta.id, meta.criteria.length)

  return (
    <div>
      <h3 className={styles.h3}>
        완료 기준{' '}
        <span className={styles.count}>
          {checked.filter((i) => i < meta.criteria.length).length}/{meta.criteria.length}
        </span>
        {cleared && <span className={styles.clear}>CLEAR</span>}
      </h3>
      <ul className={styles.criteria}>
        {meta.criteria.map((text, i) => (
          <li key={text}>
            <label>
              <input type="checkbox" checked={checked.includes(i)} onChange={() => toggle(meta.id, i)} />
              <span>{text}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
