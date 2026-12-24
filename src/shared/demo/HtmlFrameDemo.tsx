import fontBold from '@assets/fonts/a2z-bold.woff2?url'
import fontRegular from '@assets/fonts/a2z-regular.woff2?url'
import styles from './demo.module.css'

interface HtmlFrameDemoProps {
  html: string
  title: string
}

/** iframe 내부로 글꼴 전달 */
const FONT_STYLE = `<style>
@font-face { font-family: 'A2Z'; src: url('${fontRegular}') format('woff2'); font-weight: 400; }
@font-face { font-family: 'A2Z'; src: url('${fontBold}') format('woff2'); font-weight: 700; }
html { font-size: clamp(15px, min(3.7vh, 4.8vw), 34px); }
body { margin: 0; padding: 1.75rem; font-family: 'A2Z', sans-serif; line-height: 1.6; word-break: keep-all; }
</style>`

/** 스크립트 차단, 글꼴 로드용 동일 출처 허용 */
export function HtmlFrameDemo({ html, title }: HtmlFrameDemoProps) {
  return (
    <iframe
      className={styles.frame}
      title={title}
      srcDoc={html.replace('</head>', () => `${FONT_STYLE}</head>`)}
      sandbox="allow-same-origin"
    />
  )
}
