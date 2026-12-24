import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { withBase } from '@shared/lib/url'
import { moveIndex } from './moveIndex'
import { isReady, type SlotSummary } from './types'

/** START 연출을 보여주는 시간 */
const START_MS = 900

export const stageUrl = (id: string) => withBase(`/stage/${id}/`)
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

interface Options {
  slots: readonly SlotSummary[]
  /** 사용자가 직접 고르기 전에 가리킬 칸 */
  initialIndex: number
  navigate: (url: string) => void
}

/** 1P 커서: 방향키·마우스·터치로 고르고, Enter·클릭으로 입장(START 연출 → 이동) */
export function useStageCursor({ slots, initialIndex, navigate }: Options) {
  const [picked, setPicked] = useState<number>()
  const [starting, setStarting] = useState<SlotSummary>()
  const [denied, setDenied] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const viaTouch = useRef(false)
  const current = picked ?? initialIndex

  const pick = (index: number) => {
    setPicked(index)
    setDenied(false)
  }

  const enter = (target: SlotSummary) => {
    if (starting) return
    if (!isReady(target)) setDenied(true)
    else if (prefersReducedMotion()) navigate(stageUrl(target.id))
    else setStarting(target)
  }

  useEffect(() => {
    if (!starting) return
    const timer = setTimeout(() => navigate(stageUrl(starting.id)), START_MS)
    return () => clearTimeout(timer)
  }, [starting, navigate])

  // 뒤로 가기로 돌아왔을 때(bfcache) START 연출이 남아 있지 않게 한다
  useEffect(() => {
    const reset = (e: PageTransitionEvent) => {
      if (e.persisted) setStarting(undefined)
    }
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      viaTouch.current = false
      const list = listRef.current
      if (!list) return
      const columns = getComputedStyle(list).gridTemplateColumns.split(' ').length
      const next = moveIndex(current, e.key, columns, slots.length)
      if (next !== undefined) {
        e.preventDefault()
        pick(next)
        list.querySelectorAll<HTMLElement>('[data-cell]')[next]?.focus()
      } else if (e.key === 'Enter' && !(e.target as Element | null)?.closest?.('a,button')) {
        enter(slots[current])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const onClick = (e: MouseEvent, index: number, previewFirst: boolean) => {
    // 새 탭으로 열기(Ctrl·가운데 클릭 등)는 브라우저 기본 동작 그대로
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    pick(index)
    if (!previewFirst) enter(slots[index])
  }

  /** 칸 하나에 붙이는 속성 */
  const cellProps = (index: number) => ({
    'data-cell': true,
    'data-current': index === current || undefined,
    'data-denied': (denied && index === current) || undefined,
    onAnimationEnd: () => setDenied(false),
    onPointerDown: (e: PointerEvent) => {
      viaTouch.current = e.pointerType === 'touch'
    },
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === 'mouse') pick(index)
    },
    onFocus: () => {
      if (!viaTouch.current) pick(index)
    },
    // 터치는 첫 탭 = 미리보기, 한 번 더 탭 = 입장
    onClick: (e: MouseEvent) => onClick(e, index, viaTouch.current && index !== current),
  })

  return { current, starting, listRef, cellProps, onStart: (e: MouseEvent) => onClick(e, current, false) }
}

export type StageCursor = ReturnType<typeof useStageCursor>
