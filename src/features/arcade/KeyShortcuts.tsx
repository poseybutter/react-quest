import { useEffect } from 'react'
import { withBase } from '@shared/lib/url'

/** 시작 화면 단축키: Enter → 이동 (화면에는 아무것도 그리지 않음). 링크·버튼에 포커스가 있으면 그 동작에 맡긴다 */
export function KeyShortcuts({ enter }: { enter: string }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      if ((e.target as Element | null)?.closest?.('a,button,input,textarea,select')) return
      window.location.assign(withBase(enter))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enter])

  return null
}
