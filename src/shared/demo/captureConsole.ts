/** console.log 호출을 가로채 줄 단위 문자열로 모은다 (스테이지 CLI 코드를 브라우저에서 실행하기 위함) */
export function formatArgs(args: readonly unknown[]): string {
  return args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ')
}

export async function captureConsole(run: () => Promise<unknown>): Promise<string[]> {
  const lines: string[] = []
  const original = console.log
  console.log = (...args: unknown[]) => {
    lines.push(formatArgs(args))
  }
  try {
    await run()
  } finally {
    console.log = original
  }
  return lines
}

// 모듈은 한 번만 평가되므로 같은 id 는 첫 실행 결과를 재사용한다
const cache = new Map<string, Promise<string[]>>()

export function captureOnce(id: string, run: () => Promise<unknown>): Promise<string[]> {
  let hit = cache.get(id)
  if (!hit) {
    hit = captureConsole(run)
    cache.set(id, hit)
  }
  return hit
}
