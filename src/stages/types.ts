export interface StageMeta {
  /** 두 자리 번호 — 페이지 경로(`/stage/05/`)와 정렬 기준 */
  id: string
  /** 강의 섹션 이름 */
  topic: string
  /** 과제 제목 */
  title: string
  minutes: number
  /** 완료 기준 — 화면에는 나오지 않고 테스트 이름으로 쓴다 (순서 = 테스트 순서) */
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
  /** "핵심 코드" 칸에 붙여넣을 풀이 파일 (`?raw` — 실제 실행 코드 그대로). 화면에는 표시하지 않는다 */
  sources: readonly SourceFile[]
  /** 제출 양식의 글 칸에 넣을 답. 화면에는 표시하지 않는다 */
  answer: {
    /** "구현 내용" 칸 */
    implementation: string
    /** "테스트 결과" 칸 */
    testResult: string
  }
}

/** 아직 구현 전인 스테이지 (선택 화면에 COMING SOON 으로 표시) */
export type PlannedStage = Pick<StageMeta, 'id' | 'topic' | 'title' | 'minutes'>

/** 타입 추론만 돕는 헬퍼 */
export function defineStage(stage: StageModule): StageModule {
  return stage
}
