import type { ReactNode } from 'react'
import styles from './ui.module.css'

interface PanelProps {
  children: ReactNode
  label?: string
  className?: string
}

/** 시안의 파란 타일 프레임 패널 */
export function Panel({ children, label, className }: PanelProps) {
  return (
    <section aria-label={label} className={[styles.panel, className].filter(Boolean).join(' ')}>
      <div className={styles.panelInner}>{children}</div>
    </section>
  )
}
