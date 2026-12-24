import { useState } from 'react'
import { Terminal } from '@shared/demo/Terminal'
import { getRemainingTitles } from './solution.js'

const loadCli = () => import('./cli.js')

type Result = { kind: 'idle' } | { kind: 'loading' } | { kind: 'done'; text: string }

export default function Demo() {
  const [result, setResult] = useState<Result>({ kind: 'idle' })

  const run = async (shouldFail: boolean) => {
    setResult({ kind: 'loading' })
    const value = await getRemainingTitles(shouldFail, 400)
    setResult({ kind: 'done', text: Array.isArray(value) ? `[${value.join(', ')}]` : value })
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <button type="button" onClick={() => run(false)}>성공 시나리오</button>
        <button type="button" onClick={() => run(true)}>실패 시나리오</button>
        <output aria-live="polite" style={{ color: 'var(--c-yellow)' }}>
          {result.kind === 'idle' && '버튼을 눌러 실행'}
          {result.kind === 'loading' && '불러오는 중…'}
          {result.kind === 'done' && result.text}
        </output>
      </div>
      <Terminal id="03-cli" command="node cli.js" load={loadCli} />
    </div>
  )
}
