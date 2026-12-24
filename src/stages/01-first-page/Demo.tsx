import { HtmlFrameDemo } from '@shared/demo/HtmlFrameDemo'
import html from './index.html?raw'

export default function Demo() {
  return <HtmlFrameDemo html={html} title="STAGE 01 결과 페이지" />
}
