import { Terminal } from '@shared/demo/Terminal'

const loadCli = () => import('./cli.js')

export default function Demo() {
  return <Terminal id="03-cli" command="node cli.js" load={loadCli} />
}
