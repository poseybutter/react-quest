import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import styles from './ui.module.css'

export interface TabItem {
  id: string
  label: string
  panel: ReactNode
}

interface TabsProps {
  items: readonly TabItem[]
  label: string
  initialId?: string
}

/** WAI-ARIA tabs 패턴: ←/→/Home/End 로 이동, 선택된 탭만 tab 순서에 포함 */
export function Tabs({ items, label, initialId }: TabsProps) {
  const base = useId()
  const [activeId, setActiveId] = useState(initialId ?? items[0]?.id)
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  const move = (index: number) => {
    const next = items[(index + items.length) % items.length]
    setActiveId(next.id)
    refs.current[next.id]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') move(index + 1)
    else if (e.key === 'ArrowLeft') move(index - 1)
    else if (e.key === 'Home') move(0)
    else if (e.key === 'End') move(items.length - 1)
    else return
    e.preventDefault()
  }

  const active = items.find((i) => i.id === activeId) ?? items[0]

  return (
    <div>
      <div role="tablist" aria-label={label} className={styles.tabList}>
        {items.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[item.id] = el
            }}
            role="tab"
            type="button"
            id={`${base}-tab-${item.id}`}
            aria-selected={item.id === active.id}
            aria-controls={`${base}-panel-${item.id}`}
            tabIndex={item.id === active.id ? 0 : -1}
            className={styles.tab}
            onClick={() => setActiveId(item.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel-${active.id}`} aria-labelledby={`${base}-tab-${active.id}`} tabIndex={0}>
        {active.panel}
      </div>
    </div>
  )
}
