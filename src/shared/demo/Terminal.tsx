import { useState } from 'react'
import { captureOnce } from './captureConsole'
import styles from './demo.module.css'

interface TerminalProps {
  /** 캐시 키 (모듈은 한 번만 평가되므로 스테이지 안에서 유일해야 함) */
  id: string
  /** 화면에 표시할 명령어 */
  command: string
  /** CLI 파일을 동적 import 하는 함수 — console.log 출력이 터미널에 표시됨 */
  load: () => Promise<unknown>
}

type State = { kind: 'idle' } | { kind: 'running' } | { kind: 'done'; lines: string[] } | { kind: 'error'; message: string }

export function Terminal({ id, command, load }: TerminalProps) {
  const [state, setState] = useState<State>({ kind: 'idle' })

  const run = async () => {
    setState({ kind: 'running' })
    try {
      setState({ kind: 'done', lines: await captureOnce(id, load) })
    } catch (e) {
      setState({ kind: 'error', message: e instanceof Error ? e.message : String(e) })
    }
  }

  return (
    <div className={styles.terminal}>
      <div className={styles.terminalBar}>
        <span className={styles.prompt}>$ {command}</span>
        <button type="button" onClick={run} disabled={state.kind === 'running'}>
          {state.kind === 'done' ? '다시 실행' : '실행'}
        </button>
      </div>
      <pre className={styles.terminalOut} aria-live="polite" aria-label="실행 결과">
        {state.kind === 'idle' && '실행 버튼을 눌러 결과를 확인하세요.'}
        {state.kind === 'running' && '실행 중…'}
        {state.kind === 'done' && state.lines.join('\n')}
        {state.kind === 'error' && `에러: ${state.message}`}
      </pre>
    </div>
  )
}
