import type { ReactNode } from 'react'
import type { SpriteImage } from '@shared/lib/pixel'
import { withBase } from '@shared/lib/url'
import styles from './StageCabinet.module.css'

interface StageCabinetProps {
  id: string
  title: string
  stick: ReactNode
  mascot: SpriteImage
  children: ReactNode
}

export function StageCabinet({ id, title, stick, mascot, children }: StageCabinetProps) {
  return (
    <div className={styles.room}>
      {[0, 1, 2, 3].map((i) => (
        <i key={i} className={styles.bubble} aria-hidden="true" />
      ))}

      <div className={styles.cabinet}>
        <img src={mascot.url} alt="" draggable={false} className={styles.mascot} />
        <header className={styles.sign}>
          <p>STAGE {id}</p>
          <h1>{title}</h1>
        </header>

        <main className={styles.body}>
          <div className={styles.bezel}>
            <div className={styles.screen}>{children}</div>
          </div>
        </main>

        <nav className={styles.deck} aria-label="스테이지 이동">
          {stick}
          <a href={withBase('/stages/')} className={styles.list}>
            목록
          </a>
        </nav>
      </div>
    </div>
  )
}
