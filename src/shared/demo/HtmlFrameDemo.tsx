import styles from './demo.module.css'

interface HtmlFrameDemoProps {
  html: string
  title: string
}

/** HTML 문서를 샌드박스 iframe 에 그대로 렌더 (스크립트 실행 없음) */
export function HtmlFrameDemo({ html, title }: HtmlFrameDemoProps) {
  return <iframe className={styles.frame} title={title} srcDoc={html} sandbox="" />
}
