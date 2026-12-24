import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

// 스테이지 폴더에 Demo.tsx 가 있으면 자동으로 실행 탭에 연결된다 (index.ts 수정 불필요)
const loaders = import.meta.glob<{ default: ComponentType }>('../../stages/*/Demo.tsx')

const idOf = (path: string) => /\/(\d{2})-[^/]+\/Demo\.tsx$/.exec(path)?.[1]

/** 스테이지 id → lazy 데모 컴포넌트 (모듈 로드 시 한 번만 만든다) */
export const demos: ReadonlyMap<string, LazyExoticComponent<ComponentType>> = new Map(
  Object.entries(loaders).flatMap(([path, load]) => {
    const id = idOf(path)
    return id ? [[id, lazy(load)] as const] : []
  }),
)

/** 빌드 시 페이지가 "실행 탭을 보일지" 판단할 때 사용 */
export const demoIds: readonly string[] = [...demos.keys()]
