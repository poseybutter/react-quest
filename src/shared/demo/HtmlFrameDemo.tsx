import fontBold from '../../assets/fonts/a2z-bold.woff2?url'
import fontRegular from '../../assets/fonts/a2z-regular.woff2?url'
import styles from './demo.module.css'

interface HtmlFrameDemoProps {
  html: string
  title: string
}

/** iframe 은 바깥 페이지의 글꼴을 쓰지 못하므로, 표시할 때만 글꼴을 넣어 준다 (풀이 HTML 은 그대로) */
const FONT_STYLE = `<style>
@font-face { font-family: 'A2Z'; src: url('${fontRegular}') format('woff2'); font-weight: 400; }
@font-face { font-family: 'A2Z'; src: url('${fontBold}') format('woff2'); font-weight: 700; }
body { margin: 0; padding: 28px; font-family: 'A2Z', sans-serif; line-height: 1.6; word-break: keep-all; }
</style>`

/** HTML 문서를 샌드박스 iframe 에 렌더. 스크립트는 막고, 글꼴을 읽을 수 있게 같은 출처만 허용 */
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
