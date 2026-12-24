/** 선택 화면에 필요한 스테이지 정보 (페이지가 만들어 넘기는 직렬화 가능한 값) */
export interface SlotSummary {
  id: string
  topic: string
  title: string
  minutes: number
  /** 완료 기준 개수 (미구현이면 0 → COMING SOON) */
  criteria: number
}

export const isReady = (slot: SlotSummary) => slot.criteria > 0
