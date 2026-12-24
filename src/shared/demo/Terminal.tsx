import { useEffect, useState } from 'react'
import { captureOnce } from './captureConsole'
import styles from './demo.module.css'

interface TerminalProps {
  /** 캐시 키 (모듈은 한 번만 평가되므로 스테이지 안에서 유일해야 함) */
  id: string
  /** 화면에 표시할 명령어 */
  command: string
  /** CLI 파일을 동적 import 하는 함수 (컴포넌트 밖에 선언) — console.log 출력이 터미널에 표시됨 */
  load: () => Promise<unknown>
}

/** 열리자마자 CLI 코드를 실행해 출력을 보여주는 터미널 */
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
