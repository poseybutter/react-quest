import type { ReactNode } from 'react'
import { withBase } from '../lib/url'
import styles from './ui.module.css'

/** 아케이드 키 모양 링크. `to` 는 사이트 내부 경로 — 페이지 이동은 브라우저가 처리 */
export function PixelButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a href={withBase(to)} className={styles.key}>
      {children}
    </a>
  )
}
