import { createElement, Suspense } from 'react'
import { demos } from './loadDemo'
import styles from './DemoScreen.module.css'

export function DemoScreen({ id }: { id: string }) {
  const Demo = demos.get(id)
  if (!Demo) return null
  return (
    <div className={styles.demo}>
      <Suspense fallback={<p>LOADING…</p>}>{createElement(Demo)}</Suspense>
    </div>
  )
}
