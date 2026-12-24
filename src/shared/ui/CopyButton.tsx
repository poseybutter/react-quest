import { useEffect, useRef, useState } from 'react'
import { PixelButton } from './PixelButton'

interface CopyButtonProps {
  text: string
  label?: string
}

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // 클립보드 API 불가(http, 권한 거부 등): 임시 textarea 로 대체
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

export function CopyButton({ text, label = '복사' }: CopyButtonProps) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onClick = async () => {
    setState((await copy(text)) ? 'ok' : 'fail')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 1800)
  }

  return (
    <>
      <PixelButton size="small" variant="ghost" onClick={onClick}>
        {state === 'ok' ? '복사됨' : state === 'fail' ? '복사 실패' : label}
      </PixelButton>
      <span className="sr-only" role="status">
        {state === 'ok' ? '클립보드에 복사했어요' : state === 'fail' ? '복사하지 못했어요' : ''}
      </span>
    </>
  )
}
