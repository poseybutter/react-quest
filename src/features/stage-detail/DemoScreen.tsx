import { createElement, Suspense } from 'react'
import { demos } from './loadDemo'
import styles from './DemoScreen.module.css'

/** 오락기 화면 안에서 스테이지 결과물(Demo.tsx)을 실행한다 */
export function DemoScreen({ id }: { id: string }) {
  const Demo = demos.get(id)
  if (!Demo) return null
  return (
    <div className={styles.demo}>
      <Suspense fallback={<p>LOADING…</p>}>{createElement(Demo)}</Suspense>
    </div>
  )
}
