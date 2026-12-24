import type { PlannedStage } from './types'

/**
 * 전체 스테이지 로드맵 (과제 사이트 기준).
 * 스테이지를 구현하면 `src/stages/NN-slug/` 폴더가 이 목록보다 우선한다.
 */
export const ROADMAP: readonly PlannedStage[] = [
  { id: '01', topic: '시작', title: '나의 React 학습 목표 세우기', minutes: 10 },
  { id: '02', topic: '자바스크립트 기본', title: '수강률 계산기 만들기', minutes: 15 },
  { id: '03', topic: '자바스크립트 심화', title: '남은 섹션만 골라내기', minutes: 25 },
  { id: '04', topic: 'Node.js 기초', title: '터미널에서 진도표 출력하기', minutes: 20 },
  { id: '05', topic: 'React.js 개론', title: '첫 React 앱 실행과 구동 원리 이해하기', minutes: 20 },
  { id: '06', topic: 'React.js 입문', title: 'AI를 활용한 HTML → React 강의 카드 변환', minutes: 50 },
  { id: '07', topic: '카운터 앱', title: '오늘 들은 강의 세기', minutes: 30 },
  { id: '08', topic: '라이프사이클', title: '집중 타이머 켜고 끄기', minutes: 25 },
  { id: '09', topic: '투두리스트', title: '학습 할 일 목록 만들기', minutes: 45 },
  { id: '10', topic: 'useReducer', title: '할 일 변경 규칙 분리하기', minutes: 30 },
  { id: '11', topic: '최적화', title: '렌더링 최적화 단계별 비교하기', minutes: 45 },
  { id: '12', topic: 'Context', title: '상태와 변경 기능 Context 분리하기', minutes: 40 },
  { id: '13', topic: '감정 일기장', title: '감정 일기장 완성 및 나만의 기능 추가하기', minutes: 180 },
  { id: '14', topic: '끝', title: '실무 적용 및 품질 개선 사례 공유하기', minutes: 60 },
]
