import { useState } from 'react'
import type { SourceFile } from '@stages/types'
import { CopyButton } from '@shared/ui/CopyButton'
import styles from './stage.module.css'

/** 파일 탭 + 코드 + 복사 버튼. 표시 코드는 실제 실행되는 소스 파일 그대로 */
export function CodeViewer({ files }: { files: readonly SourceFile[] }) {
  const [index, setIndex] = useState(0)
  const file = files[index] ?? files[0]

  return (
    <div className={styles.code}>
      <div className={styles.codeBar}>
        <div role="group" aria-label="파일 선택" className={styles.fileTabs}>
          {files.map((f, i) => (
            <button
              key={f.name}
              type="button"
              aria-pressed={i === index}
              className={styles.fileTab}
              onClick={() => setIndex(i)}
            >
              {f.name}
            </button>
          ))}
        </div>
        <CopyButton text={file.code} label="코드 복사" />
      </div>
      <pre className={styles.pre} tabIndex={0} aria-label={`${file.name} 코드`}>
        <code>{file.code}</code>
      </pre>
    </div>
  )
}
