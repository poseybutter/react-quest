import type { ReactNode } from 'react'
import { withBase } from '../lib/url'
import styles from './ui.module.css'

export function PixelButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a href={withBase(to)} className={styles.key}>
      {children}
    </a>
  )
}
