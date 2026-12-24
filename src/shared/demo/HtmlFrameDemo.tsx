import { useEffect, useRef } from 'react'
import a2zBold from '@assets/fonts/a2z-bold.woff2?url'
import a2zRegular from '@assets/fonts/a2z-regular.woff2?url'
import dungGeunMo from '@assets/fonts/dunggeunmo-subset.woff2?url'
import pressStart from '@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2?url'
import styles from './demo.module.css'

interface HtmlFrameDemoProps {
  html: string
  title: string
  /** 풀이의 시작 함수 */
  start?: (document: Document) => void
}

const face = (family: string, url: string, weight = 400) =>
  `@font-face { font-family: '${family}'; src: url('${url}') format('woff2'); font-weight: ${weight}; }`

/** iframe 내부로 글꼴 전달 */
const BASE_STYLE = `<style>
${face('A2Z', a2zRegular)}
${face('A2Z', a2zBold, 700)}
${face('DungGeunMo', dungGeunMo)}
${face('Press Start 2P', pressStart)}
html { font-size: clamp(15px, min(3.7vh, 4.8vw), 34px); }
body { margin: 0; padding: 1.75rem; font-family: 'A2Z', sans-serif; line-height: 1.6; word-break: keep-all; }
</style>`

/** 스크립트 차단, 글꼴 로드용 동일 출처 허용 */
export function HtmlFrameDemo({ html, title, start }: HtmlFrameDemoProps) {
  const ref = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const frame = ref.current
    if (!frame) return
    let ready: Document | null = null

    const init = () => {
      const doc = frame.contentDocument
      if (!doc || doc === ready || doc.URL !== 'about:srcdoc' || doc.readyState !== 'complete') return
      ready = doc
      start?.(doc)
      // iframe 포커스 중 조이스틱 방향키 유지
      doc.addEventListener('keydown', (e) => {
        if ((e.target as Element).closest('input,textarea,select')) return
        window.dispatchEvent(new KeyboardEvent('keydown', { key: e.key }))
      })
    }

    init()
    frame.addEventListener('load', init)
    return () => frame.removeEventListener('load', init)
  }, [start])

  return (
    <iframe
      ref={ref}
      className={styles.frame}
      title={title}
      srcDoc={html.replace('<head>', () => `<head>${BASE_STYLE}`)}
      sandbox="allow-same-origin"
    />
  )
}
