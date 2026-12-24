# React Quest

React 실습 풀이 모음 — STAGE 01~14, 아케이드 시작 화면 + 스테이지별 페이지

**배포** https://poseybutter.github.io/react-quest/

---

## 화면

| 경로 | 내용 |
|------|------|
| `/` | 시작 화면 (START · Enter) |
| `/stages/` | 스테이지 선택 (방향키 · 마우스 · 터치, 미구현은 COMING SOON) |
| `/stage/01/` ~ `/stage/14/` | 과제 · 풀이 · 실행 · 제출 문구 |

---

## 기술 스택

| 구분 | 사용 | 용도 |
|------|------|------|
| 프레임워크 | Astro 7 | 페이지별 정적 HTML 생성 (멀티페이지) |
| UI | React 19 (아일랜드) | 체크리스트 · 탭 · 코드 복사 · 데모 · 배경 |
| 언어 | TypeScript (인프라) · JS/JSX (스테이지 풀이) | 풀이 파일은 강의 기준 유지 |
| 스타일 | CSS Modules · 디자인 토큰 | 컴포넌트별 스코프 |
| 폰트 | Press Start 2P · 둥근모꼴+Fixedsys | 셀프 호스팅 |
| 테스트 | Vitest · Testing Library | 완료 기준 = 테스트 케이스 |
| 린트 | oxlint | |
| 배포 | GitHub Actions → GitHub Pages | main push 시 자동 |

---

## SPA 대신 Astro를 선택한 이유

| 항목 | SPA (React Router) | Astro (MPA) |
|------|--------------------|-------------|
| 페이지 이동 | 화면만 교체 | 페이지마다 새로 로드 |
| 라이브러리 초기화 | 이동 후 재초기화 필요, 누락 시 깨짐 | 페이지 로드 시 항상 초기화 |
| 페이지별 CSS | 이전 페이지 스타일이 남아 충돌 | 페이지 단위로 분리 |
| 주소 (GitHub Pages) | `/#/stage/05` 해시 필요 | `/stage/05/` 그대로 |
| 첫 화면 | JS 실행 후 렌더 | 완성된 HTML 즉시 표시 |
| JS 용량 | 전체 앱 | 인터랙션 부분만 |

- 사이트 성격이 앱이 아닌 **문서 모음** → 페이지 간 유지할 상태 없음
- React는 이동이 아닌 **인터랙션 조각**에만 사용 (체크리스트 · 탭 · 복사 · 데모)
- 링크 hover 시 다음 페이지 미리 받기(prefetch)로 이동 체감 속도 보완

---

## 실행

```bash
npm install
npm run dev        # 개발 서버 (http://localhost:4321/react-quest/)
npm run lint       # 린트
npm run typecheck  # 타입 검사
npm test           # 테스트
npm run build      # 빌드 (dist/)
npm run check      # PR 전 전체 검사 (린트 → 타입 → 테스트 → 빌드)
npm run preview    # 빌드 결과 확인
npm run report     # STAGE 터미널 출력 확인
```

---

## 구조

```
src/
├─ pages/          파일 = 페이지 (index · stages/ · stage/[id] · 404)
├─ layouts/        BaseLayout (head 공통) · ArcadeLayout (배경 · HUD · 푸터)
├─ features/
│  ├─ arcade/        버블 배경 · 로고 · HUD
│  ├─ stage-select/  스테이지 선택 화면
│  ├─ stage-detail/  스테이지 상세 (코드 뷰어 · 체크리스트)
│  └─ progress/      진행 상태 저장 (localStorage)
├─ stages/         스테이지 폴더 1개 = 스테이지 1개 (자동 등록)
└─ shared/         공통 UI · 데모 부품 · 스타일 · 유틸
```

스테이지 추가 방법 → [docs/스테이지-추가-방법.md](docs/스테이지-추가-방법.md)
설계 배경 → [docs/설계.md](docs/설계.md)
작업 규칙 → [CONTRIBUTING.md](CONTRIBUTING.md) · 전체 문서 → [docs/README.md](docs/README.md)

