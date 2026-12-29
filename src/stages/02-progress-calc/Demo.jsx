import { HtmlFrameDemo } from '@shared/demo/HtmlFrameDemo'
import html from './index.html?raw'
import { start } from './main.js'

export default function Demo() {
  return <HtmlFrameDemo html={html} start={start} title="수강률 계산기" />
}
