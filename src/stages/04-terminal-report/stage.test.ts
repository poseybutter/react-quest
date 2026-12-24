import pkg from '../../../package.json'
import mainSrc from './main.js?raw'
import progressSrc from './progress.js?raw'
import stage from './index'

describe('STAGE 04 · 터미널에서 진도표 출력하기', () => {
  it(stage.meta.criteria[0], () => {
    expect(progressSrc).toMatch(/export function calcProgress/)
    expect(mainSrc).toMatch(/import \{ calcProgress \} from "\.\/progress\.js"/)
  })

  it(stage.meta.criteria[1], async () => {
    expect(pkg.scripts.report).toBe('node src/stages/04-terminal-report/main.js')

    const lines: string[] = []
    const spy = vi.spyOn(console, 'log').mockImplementation((...args: unknown[]) => {
      lines.push(args.join(' '))
    })
    try {
      await import('./main.js')
    } finally {
      spy.mockRestore()
    }

    expect(lines).toHaveLength(3)
    expect(lines[1]).toBe('예시 팀 A: 35.7% (5/14)')
    expect(lines[2]).toBe('예시 팀 B: 64.3% (9/14)')
  })

  it(stage.meta.criteria[2], () => {
    expect(stage.sources.map((s) => s.name)).toEqual(['progress.js', 'main.js'])
    expect(stage.answer.testResult).toContain('npm run report')
    expect(stage.answer.testResult).toContain('예시 팀 A: 35.7% (5/14)')
  })

  it('팀 간 순위·비교 표현이 없다', () => {
    expect(mainSrc).not.toMatch(/순위|랭킹|1위|rank/i)
  })
})
