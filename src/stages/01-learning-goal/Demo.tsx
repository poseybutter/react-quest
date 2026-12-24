import { HtmlFrameDemo } from '@shared/demo/HtmlFrameDemo'
import html from './index.html?raw'

export default function Demo() {
  return <HtmlFrameDemo html={html} title="나의 React 학습 목표" />
}
