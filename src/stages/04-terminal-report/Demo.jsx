import { Terminal } from '@shared/demo/Terminal'

const loadMain = () => import('./main.js')

export default function Demo() {
  return <Terminal id="04-main" command="npm run report" load={loadMain} />
}
