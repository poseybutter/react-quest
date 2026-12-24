import { useCallback, useSyncExternalStore } from 'react'
import {
  isStageCleared,
  progressRepository,
  toggleCriterion,
  type ProgressRepository,
  type ProgressState,
} from './store'

/** 서버 렌더링·하이드레이션 첫 렌더는 항상 빈 상태 (저장된 값은 마운트 직후 반영) */
const SERVER_STATE: ProgressState = Object.freeze({})
const getServerState = () => SERVER_STATE

export function useProgress(repo: ProgressRepository = progressRepository) {
  const state: ProgressState = useSyncExternalStore(repo.subscribe, repo.read, getServerState)

  const toggle = useCallback(
    (stageId: string, index: number) => repo.write(toggleCriterion(repo.read(), stageId, index)),
    [repo],
  )

  const isCleared = useCallback(
    (stageId: string, criteriaCount: number) => isStageCleared(state, stageId, criteriaCount),
    [state],
  )

  return { state, toggle, isCleared }
}
