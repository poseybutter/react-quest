import { captureConsole, captureOnce, formatArgs } from './captureConsole'

describe('captureConsole', () => {
  it('console.log 출력을 줄 단위로 모으고 원래 console 을 복구한다', async () => {
    const before = console.log
    const lines = await captureConsole(async () => {
      console.log('a', 1)
      await Promise.resolve()
      console.log('b')
    })
    expect(lines).toEqual(['a 1', 'b'])
    expect(console.log).toBe(before)
  })

  it('실행 중 에러가 나도 console 을 복구한다', async () => {
    const before = console.log
    await expect(captureConsole(async () => { throw new Error('boom') })).rejects.toThrow('boom')
    expect(console.log).toBe(before)
  })

  it('formatArgs: 문자열이 아니면 JSON 으로', () => {
    expect(formatArgs(['x', { a: 1 }, [1, 2]])).toBe('x {"a":1} [1,2]')
  })

  it('captureOnce: 같은 id 는 한 번만 실행', async () => {
    const run = vi.fn(async () => { console.log('once') })
    const [a, b] = await Promise.all([captureOnce('t-once', run), captureOnce('t-once', run)])
    expect(run).toHaveBeenCalledTimes(1)
    expect(a).toEqual(['once'])
    expect(b).toBe(a)
  })
})
