import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

const loaders = import.meta.glob<{ default: ComponentType }>('../../stages/*/Demo.tsx')

const idOf = (path: string) => /\/(\d{2})-[^/]+\/Demo\.tsx$/.exec(path)?.[1]

export const demos: ReadonlyMap<string, LazyExoticComponent<ComponentType>> = new Map(
  Object.entries(loaders).flatMap(([path, load]) => {
    const id = idOf(path)
    return id ? [[id, lazy(load)] as const] : []
  }),
)

/** CLEAR 표시와 결과물 화면의 공통 기준 */
export const demoIds: readonly string[] = [...demos.keys()]
