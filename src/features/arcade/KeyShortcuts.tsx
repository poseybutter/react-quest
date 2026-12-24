import { useEffect } from 'react'
import { withBase } from '@shared/lib/url'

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
