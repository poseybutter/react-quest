import { ROADMAP } from './planned'
import type { PlannedStage, StageModule } from './types'

type StageModules = Record<string, { default: StageModule }>

const ID_PATTERN = /^\d{2}$/

export function buildRegistry(modules: StageModules): StageModule[] {
  const list = Object.entries(modules).map(([path, mod]) => {
    const stage = mod.default
    const where = `[stages] ${path}`
    if (!stage?.meta) throw new Error(`${where}: default export 가 StageModule 이 아님`)
    if (!ID_PATTERN.test(stage.meta.id)) throw new Error(`${where}: id 는 두 자리 숫자 (받은 값: ${stage.meta.id})`)
    if (stage.meta.criteria.length === 0) throw new Error(`${where}: 완료 기준이 비어 있음`)
    if (stage.sources.length === 0) throw new Error(`${where}: 풀이 코드가 비어 있음`)
    if (!stage.answer.implementation.trim() || !stage.answer.testResult.trim()) throw new Error(`${where}: 구현 내용·테스트 결과가 비어 있음`)
    return stage
  })

  const seen = new Set<string>()
  for (const stage of list) {
    if (seen.has(stage.meta.id)) throw new Error(`[stages] id 중복: ${stage.meta.id}`)
    seen.add(stage.meta.id)
  }
  return list.sort((a, b) => a.meta.id.localeCompare(b.meta.id))
}

// 폴더 추가만으로 자동 등록
const modules = import.meta.glob<{ default: StageModule }>('./*/index.ts', { eager: true })

export const stages: readonly StageModule[] = buildRegistry(modules)

export interface StageSlot {
  id: string
  topic: string
  title: string
  minutes: number
  stage?: StageModule
}

export function buildSlots(implemented: readonly StageModule[], roadmap: readonly PlannedStage[] = ROADMAP): StageSlot[] {
  const byId = new Map(implemented.map((s) => [s.meta.id, s]))
  const slots: StageSlot[] = roadmap.map((p) => {
    const stage = byId.get(p.id)
    return stage
      ? { id: p.id, topic: stage.meta.topic, title: stage.meta.title, minutes: stage.meta.minutes, stage }
      : { ...p }
  })
  for (const s of implemented) {
    if (!roadmap.some((p) => p.id === s.meta.id)) {
      slots.push({ id: s.meta.id, topic: s.meta.topic, title: s.meta.title, minutes: s.meta.minutes, stage: s })
    }
  }
  return slots.sort((a, b) => a.id.localeCompare(b.id))
}

export const slots: readonly StageSlot[] = buildSlots(stages)

export function findSlot(id: string | undefined): StageSlot | undefined {
  return slots.find((s) => s.id === id)
}

export function neighbors(id: string): { prev?: string; next?: string } {
  const i = slots.findIndex((s) => s.id === id)
  if (i < 0) return {}
  return { prev: slots[i - 1]?.id, next: slots[i + 1]?.id }
}
