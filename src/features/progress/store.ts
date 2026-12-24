/**
 * 완료 기준 체크 상태 저장소.
 * 지금은 localStorage 구현 하나뿐이지만, 인터페이스를 분리해 두어
 * 나중에 서버·다른 저장 방식으로 교체해도 화면 코드는 바뀌지 않는다.
 */

/** 스테이지 id → 체크한 완료 기준의 index 목록 */
export type ProgressState = Readonly<Record<string, readonly number[]>>

export interface ProgressRepository {
  read(): ProgressState
  write(state: ProgressState): void
  subscribe(listener: () => void): () => void
}

const KEY = 'react-quest:progress:v1'
const EMPTY: ProgressState = Object.freeze({})

function parse(raw: string | null): ProgressState {
  if (!raw) return EMPTY
  try {
    const value: unknown = JSON.parse(raw)
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return EMPTY
    const out: Record<string, number[]> = {}
    for (const [id, list] of Object.entries(value)) {
      if (Array.isArray(list)) out[id] = list.filter((n): n is number => Number.isInteger(n) && n >= 0)
    }
    return out
  } catch {
    return EMPTY
  }
}

/** localStorage 가 없는 환경(빌드·서버 렌더링)용: 저장 없이 항상 빈 상태 */
const noStorage: Pick<Storage, 'getItem' | 'setItem'> = { getItem: () => null, setItem: () => undefined }

export function createLocalStorageRepository(
  storage: Pick<Storage, 'getItem' | 'setItem'> = typeof localStorage === 'undefined' ? noStorage : localStorage,
): ProgressRepository {
  let rawCache: string | null | undefined
  let stateCache: ProgressState = EMPTY
  const listeners = new Set<() => void>()

  const notify = () => listeners.forEach((l) => l())

  return {
    // useSyncExternalStore 는 같은 값이면 같은 참조를 요구하므로 raw 문자열 기준으로 캐시
    read() {
      let raw: string | null = null
      try {
        raw = storage.getItem(KEY)
      } catch {
        return stateCache
      }
      if (raw !== rawCache) {
        rawCache = raw
        stateCache = parse(raw)
      }
      return stateCache
    },
    write(state) {
      try {
        storage.setItem(KEY, JSON.stringify(state))
      } catch {
        // 저장 불가(사파리 프라이빗 모드 등): 이번 방문에만 반영
        stateCache = state
      }
      notify()
    },
    subscribe(listener) {
      listeners.add(listener)
      if (typeof window === 'undefined') return () => listeners.delete(listener)
      const onStorage = (e: StorageEvent) => {
        if (e.key === KEY) listener()
      }
      window.addEventListener('storage', onStorage)
      return () => {
        listeners.delete(listener)
        window.removeEventListener('storage', onStorage)
      }
    },
  }
}

export const progressRepository: ProgressRepository = createLocalStorageRepository()

/** 순수 함수: 기준 하나를 켜고 끈 새 상태 */
export function toggleCriterion(state: ProgressState, stageId: string, index: number): ProgressState {
  const current = state[stageId] ?? []
  const next = current.includes(index) ? current.filter((i) => i !== index) : [...current, index].sort((a, b) => a - b)
  return { ...state, [stageId]: next }
}

export function isStageCleared(state: ProgressState, stageId: string, criteriaCount: number): boolean {
  if (criteriaCount === 0) return false
  const checked = state[stageId] ?? []
  return Array.from({ length: criteriaCount }, (_, i) => i).every((i) => checked.includes(i))
}
