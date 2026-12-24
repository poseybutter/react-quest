export interface StageMeta {
  /** 두 자리 숫자 */
  id: string
  topic: string
  title: string
  minutes: number
  /** 테스트 이름으로 사용, 화면 미표시 */
  criteria: readonly string[]
}

export type SourceLanguage = 'js' | 'jsx' | 'html' | 'css' | 'json'

export interface SourceFile {
  name: string
  code: string
  language: SourceLanguage
}

export interface StageModule {
  meta: StageMeta
  /** 제출용 핵심 코드, 화면 미표시 */
  sources: readonly SourceFile[]
  /** 제출용 글, 화면 미표시 */
  answer: {
    implementation: string
    testResult: string
  }
}

export type PlannedStage = Pick<StageMeta, 'id' | 'topic' | 'title' | 'minutes'>

export function defineStage(stage: StageModule): StageModule {
  return stage
}
