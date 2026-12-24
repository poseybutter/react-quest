export interface StageMeta {
  /** 두 자리 번호 — 페이지 경로(`/stage/05/`)와 정렬 기준 */
  id: string
  /** 강의 섹션 이름 */
  topic: string
  /** 과제 제목 */
  title: string
  /** 과제 설명 한 줄 (사이트 과제 화면 기준) */
  summary: string
  minutes: number
  /** 완료 기준 — 화면 체크리스트 순서 = 테스트 케이스 순서 */
  criteria: readonly string[]
}

export type SourceLanguage = 'js' | 'jsx' | 'html' | 'css' | 'json'

export interface SourceFile {
  /** 화면에 보일 파일 이름 */
  name: string
  code: string
  language: SourceLanguage
}

export interface StageModule {
  meta: StageMeta
  /** 풀이 코드 (`?raw` 로 가져와 화면에 보이는 코드 = 실제 실행 코드) */
  sources: readonly SourceFile[]
  /** 과제 사이트 "실습 내용" 칸에 붙여넣을 문구 */
  submission: string
}

/** 아직 구현 전인 스테이지 (선택 화면에 COMING SOON 으로 표시) */
export type PlannedStage = Pick<StageMeta, 'id' | 'topic' | 'title' | 'minutes'>

/** 타입 추론만 돕는 헬퍼 */
export function defineStage(stage: StageModule): StageModule {
  return stage
}

/** 페이지(Astro) → 화면(React 아일랜드)으로 넘기는 직렬화 가능한 스테이지 데이터 */
export interface StageData extends StageModule {
  /** 같은 폴더에 Demo.tsx 가 있으면 true (실행 탭 노출) */
  hasDemo: boolean
}
