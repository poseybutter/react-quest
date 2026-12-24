/** 선택 화면에 필요한 스테이지 정보 (페이지가 만들어 넘기는 직렬화 가능한 값) */
export interface SlotSummary {
  id: string
  topic: string
  title: string
  minutes: number
  /** 결과물이 올라온 스테이지 (아니면 COMING SOON) */
  ready: boolean
}
