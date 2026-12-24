import { createElement, Suspense } from 'react'
import type { StageData } from '@stages/types'
import { CopyButton } from '@shared/ui/CopyButton'
import { Panel } from '@shared/ui/Panel'
import { Tabs, type TabItem } from '@shared/ui/Tabs'
import { CodeViewer } from './CodeViewer'
import { CriteriaChecklist } from './CriteriaChecklist'
import { demos } from './loadDemo'
import styles from './stage.module.css'

/** 스테이지 상세: 과제 · 풀이 · 실행 · 제출 문구 */
export function StageView({ stage }: { stage: StageData }) {
  const { meta, sources, submission, hasDemo } = stage
  const Demo = hasDemo ? demos.get(meta.id) : undefined

  const items: TabItem[] = [
    {
      id: 'task',
      label: '과제',
      panel: (
        <div className={styles.section}>
          <p className={styles.summary}>{meta.summary}</p>
          <CriteriaChecklist meta={meta} />
        </div>
      ),
    },
    { id: 'code', label: '풀이', panel: <CodeViewer files={sources} /> },
  ]

  if (Demo) {
    items.push({
      id: 'demo',
      label: '실행',
      panel: (
        <div className={styles.demo}>
          <Suspense fallback={<p>불러오는 중…</p>}>
            {createElement(Demo)}
          </Suspense>
        </div>
      ),
    })
  }

  items.push({
    id: 'submission',
    label: '제출 문구',
    panel: (
      <div className={styles.section}>
        <p className={styles.hint}>과제 사이트의 “실습 내용” 칸에 붙여넣는 문구예요.</p>
        <div className={styles.submissionBar}>
          <CopyButton text={submission} label="문구 복사" />
        </div>
        <pre className={styles.pre} tabIndex={0} aria-label="제출 문구">
          {submission}
        </pre>
      </div>
    ),
  })

  return (
    <Panel label={`STAGE ${meta.id}`}>
      <Tabs items={items} label={`STAGE ${meta.id} 내용`} />
    </Panel>
  )
}
