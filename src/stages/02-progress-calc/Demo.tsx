import { useState } from 'react'
import { calcProgress } from './calcProgress.js'
import styles from './Demo.module.css'

export default function Demo() {
  const [done, setDone] = useState(5)
  const [total, setTotal] = useState(14)

  return (
    <div className={styles.calc}>
      <output aria-live="polite">{calcProgress(done, total)}</output>
      <div>
        <label>
          완료 <input type="number" min={0} value={Number.isNaN(done) ? '' : done} onChange={(e) => setDone(e.target.valueAsNumber)} />
        </label>
        <label>
          전체 <input type="number" min={0} value={Number.isNaN(total) ? '' : total} onChange={(e) => setTotal(e.target.valueAsNumber)} />
        </label>
      </div>
    </div>
  )
}
