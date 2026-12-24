import { useEffect } from 'react'
import { withBase } from '@shared/lib/url'

interface KeyShortcutsProps {
  /** Enter 로 이동할 경로 (시작 화면) */
  enter?: string
  /** ←/→ 로 이동할 경로 (스테이지 페이지) */
  prev?: string
  next?: string
}

/** 키보드 단축키 (화면에는 아무것도 그리지 않음). 입력창·버튼·탭에 포커스가 있을 땐 방해하지 않는다 */
export function KeyShortcuts({ enter, prev, next }: KeyShortcutsProps) {
  useEffect(() => {
    const go = (path: string) => window.location.assign(withBase(path))
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      const t = e.target as HTMLElement | null
      if (t && t !== document.body && t.closest('a,button,input,textarea,select,[role="tab"],pre')) return
      if (e.key === 'Enter' && enter) go(enter)
      else if (e.key === 'ArrowLeft' && prev) go(prev)
      else if (e.key === 'ArrowRight' && next) go(next)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enter, prev, next])

  return null
}
