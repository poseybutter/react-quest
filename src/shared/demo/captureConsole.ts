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

// 모듈 단일 평가로 인한 첫 결과 재사용
const cache = new Map<string, Promise<string[]>>()

export function captureOnce(id: string, run: () => Promise<unknown>): Promise<string[]> {
  let hit = cache.get(id)
  if (!hit) {
    hit = captureConsole(run)
    cache.set(id, hit)
  }
  return hit
}
