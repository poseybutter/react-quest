import { useEffect, useState } from 'react'
import { captureOnce } from './captureConsole'
import styles from './demo.module.css'

interface TerminalProps {
  /** 스테이지별 고유 캐시 키 */
  id: string
  command: string
  /** 재실행 방지를 위해 컴포넌트 밖 선언 필요 */
  load: () => Promise<unknown>
}

export function Terminal({ id, command, load }: TerminalProps) {
  const [output, setOutput] = useState('실행 중…')

  useEffect(() => {
    let alive = true
    captureOnce(id, load).then(
      (lines) => alive && setOutput(lines.join('\n')),
      (e: unknown) => alive && setOutput(`에러: ${e instanceof Error ? e.message : String(e)}`),
    )
    return () => {
      alive = false
    }
  }, [id, load])

  return (
    <div className={styles.terminal}>
      <p className={styles.prompt}>$ {command}</p>
      <pre className={styles.terminalOut} aria-live="polite" aria-label="실행 결과">
        {output}
      </pre>
    </div>
  )
}
