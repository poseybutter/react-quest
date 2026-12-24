import type { PlannedStage } from './types'

/**
 * 전체 스테이지 로드맵 (과제 사이트 기준).
 * 스테이지를 구현하면 `src/stages/NN-slug/` 폴더가 이 목록보다 우선한다.
 */
export const ROADMAP: readonly PlannedStage[] = [
  { id: '01', topic: '시작', title: '첫 학습 페이지 열기', minutes: 10 },
  { id: '02', topic: '자바스크립트 기본', title: '수강률 계산기 만들기', minutes: 15 },
  { id: '03', topic: '자바스크립트 심화', title: '남은 섹션만 골라내기', minutes: 25 },
  { id: '04', topic: 'Node.js 기초', title: '터미널에서 진도표 출력하기', minutes: 20 },
  { id: '05', topic: 'React.js 개론', title: '학습 홈 화면 조립하기', minutes: 20 },
  { id: '06', topic: 'React.js 입문', title: 'HTML을 강의 카드로 바꾸기', minutes: 35 },
  { id: '07', topic: '카운터 앱', title: '오늘 들은 강의 세기', minutes: 30 },
  { id: '08', topic: '라이프사이클', title: '집중 타이머 켜고 끄기', minutes: 25 },
  { id: '09', topic: '투두리스트', title: '학습 할 일 목록 만들기', minutes: 45 },
  { id: '10', topic: 'useReducer', title: '할 일 변경 규칙 분리하기', minutes: 30 },
  { id: '11', topic: '최적화', title: '목록 렌더링 전후 비교하기', minutes: 35 },
  { id: '12', topic: 'Context', title: '목록과 요약판 연결하기', minutes: 35 },
  { id: '13', topic: '감정 일기장', title: '월별 감정 일기장 완성하기', minutes: 120 },
  { id: '14', topic: '끝', title: '팀에 공유할 개선 사례 만들기', minutes: 30 },
]
