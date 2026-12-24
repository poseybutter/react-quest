import { useState } from 'react'
import { Terminal } from '@shared/demo/Terminal'
import { calcProgress } from './calcProgress.js'

const loadCli = () => import('./cli.js')

export default function Demo() {
  const [done, setDone] = useState(5)
  const [total, setTotal] = useState(14)

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <label>
          완료{' '}
          <input type="number" min={0} value={done} onChange={(e) => setDone(e.target.valueAsNumber)} style={{ width: 72 }} />
        </label>
        <label>
          전체{' '}
          <input type="number" min={0} value={total} onChange={(e) => setTotal(e.target.valueAsNumber)} style={{ width: 72 }} />
        </label>
        <output aria-live="polite" style={{ fontFamily: 'var(--font-pixel)', fontSize: 14, color: 'var(--c-yellow)' }}>
          = {calcProgress(done, total)}
        </output>
      </form>
      <Terminal id="02-cli" command="node cli.js" load={loadCli} />
    </div>
  )
}
