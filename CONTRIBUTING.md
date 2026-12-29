# 기여 가이드

이 문서는 이 저장소의 작업 규칙 원본입니다. 사람과 AI 작업자 모두 이 문서를 따릅니다.
AI 작업자는 [`AGENTS.md`](AGENTS.md)의 권한 경계를 함께 적용합니다. 전체 문서 위치는 [`docs/README.md`](docs/README.md)에 있습니다.

## 1. 기본 원칙

- PR 하나는 목적 하나만 가집니다. 스테이지 추가는 스테이지 하나당 PR 하나입니다.
- 규칙은 한 문서에만 둡니다. 코드와 문서가 어긋나면 같은 PR에서 문서를 고칩니다.
- 추상화는 두 곳 이상에서 필요해졌을 때 도입합니다.

## 2. Git과 GitHub

### 커밋 메시지

형식은 `type: 작업 요약` **한 줄**입니다. 본문 없이, 명사형으로 끝냅니다. PR 제목도 같은 형식을 씁니다.

| 타입 | 용도 |
| --- | --- |
| `feat` | 스테이지·기능 추가 |
| `fix` | 버그 수정 |
| `refactor` | 동작을 유지하는 구조 개선 |
| `style` | 동작 변화 없는 화면 디자인 조정 |
| `test` | 테스트 추가·수정 |
| `docs` | 문서 변경 |
| `ci` | CI·배포 자동화 변경 |
| `chore` | 설정·의존성·기타 |

### 브랜치

- 브랜치: `<type>/<작업요약>` (영문 kebab-case). 예: `feat/stage-06-lecture-card`
- `main` 머지가 곧 배포입니다. `main`에 직접 push하지 않고 PR로 올립니다. 최초 커밋만 예외입니다.

### PR

| 순서 | 할 일 |
| --- | --- |
| 1 | `main`에서 브랜치 생성 → 작업 → `npm run check` |
| 2 | [리뷰 체크리스트](docs/ai/리뷰-체크리스트.md)로 자체 검수 |
| 3 | [PR 템플릿](.github/pull_request_template.md) 구조로 PR 생성 |
| 4 | CI·PR 제목 검사 통과, CodeRabbit 코멘트 처리 (반영하거나 이유를 답글로) |
| 5 | squash merge → 배포 사이트 확인 |

- 체크박스는 사실대로만 체크합니다. 확인하지 못한 항목은 비우고 "확인 필요: <경로>"를 적습니다.
- 리뷰 기준은 [`.coderabbit.yaml`](.coderabbit.yaml)에 있습니다.
- CodeRabbit 리뷰가 자동으로 시작되지 않으면 PR에 `@coderabbitai review` 코멘트를 남깁니다.

## 3. 폴더 구조

| 경로 | 책임 |
| --- | --- |
| `src/pages/` | 파일 = 주소. 데이터 준비와 조립만 |
| `src/layouts/` | 페이지 공통 틀 |
| `src/features/<화면>/` | 화면별 코드 (컴포넌트·훅·CSS·테스트) |
| `src/stages/NN-slug/` | 과제 풀이 하나 |
| `src/shared/` | `ui`(공통 UI) · `demo`(데모 부품) · `lib`(유틸) · `styles`(토큰) |

### 의존 방향

`pages → layouts → features → stages → shared` — 왼쪽이 오른쪽만 참조합니다 (건너뛰기 가능).

- `shared`·`stages`·`features`의 역방향 참조는 oxlint가 에러로 잡습니다 (`.oxlintrc.json`, 별칭 import 기준).
- `features`끼리는 참조하지 않습니다. 자동 검사가 없어 리뷰에서 확인합니다.

### 새 코드 위치

| 상황 | 위치 |
| --- | --- |
| 한 화면에서만 사용 | `features/<화면>` |
| 두 화면 이상에서 사용 | `shared/ui` · `shared/lib` |
| 스테이지 데모끼리 공용 | `shared/demo` |
| 특정 과제의 풀이 | `stages/NN-slug` |

### 파일과 네이밍

- 컴포넌트는 `PascalCase.tsx`, 훅은 `use`로 시작하는 `camelCase.ts`, 그 외 모듈은 `camelCase.ts`.
- 새 컴포넌트의 CSS Module은 컴포넌트와 같은 이름을 씁니다 (`StageCell.tsx` ↔ `StageCell.module.css`).
- 폴더를 넘는 import는 별칭(`@assets` `@features` `@layouts` `@shared` `@stages`), 같은 폴더는 `./`를 씁니다.
- 별칭을 추가하면 `astro.config.mjs`와 `tsconfig.app.json`을 함께 고칩니다.

## 4. 코드 작성 규칙

### 스테이지

- `src/stages/`는 JS/JSX만 씁니다. 그 밖의 사이트 코드는 TS입니다.
- 제출하는 코드가 실제 실행 코드입니다. 설명용 복사본을 만들지 않습니다.
- 풀이 로직은 순수 모듈로 분리합니다 (브라우저 데모·Node CLI·테스트가 같은 모듈 사용).
- STAGE 01~04는 React를 쓰지 않습니다. 결과물도 HTML·JS로 만들고, `Demo.jsx`는 화면에 띄우는 연결만 맡습니다.
- 스테이지 화면에는 결과물(`Demo.jsx`)만 띄웁니다. 제출용 글은 `implementation.md`(구현 내용)와 `test-result.md`(테스트 결과)에 둡니다.
- `test-result.md`에는 실제로 실행한 결과만 적고, 풀이를 고치면 다시 실행해 갱신합니다.

### Astro·React

- `.astro`는 타입 검사가 안 되므로 로직을 두지 않습니다.
- 내부 링크는 `withBase()`를 씁니다 (배포 경로 `/react-quest`).
- 브라우저 전용 값(`window`·`localStorage`)은 빌드 단계 렌더링에서도 import가 깨지지 않게 다룹니다.
- 화면 컴포넌트가 커지면 훅(동작)과 하위 컴포넌트(표시)로 나눕니다. 예: `features/stage-select`

### 스타일

- 색상은 `shared/styles/tokens.css`의 토큰을 씁니다. 도트 그림 데이터, 벽돌 타일 그림, 투명도만 다른 그림자, 단독으로 실행되는 과제 풀이 파일은 예외입니다.
- 영문 도트 글자는 `--font-pixel`, 본문은 `--font-body`, 결과물 미리보기 안은 `--font-preview`를 씁니다. 도트 느낌이 필요한 터미널(`--font-body`)과 STAGE 02 계산기(`--font-pixel`)는 예외입니다.
- 도트 그림은 `shared/lib/pixel.ts`의 SVG로 만듭니다. canvas는 쓰지 않습니다.
- 애니메이션은 `prefers-reduced-motion`에서 꺼져야 합니다.

### 주석

- 꼭 필요한 경우가 아니면 남기지 않습니다. 코드로 드러나는 내용은 적지 않습니다.
- 필요하면 한 줄, 간결한 명사형으로 적습니다.

## 5. 테스트와 검증

- PR 전에 `npm run check`를 실행합니다 (lint → typecheck → test → build).
- 완료 기준 하나당 테스트 하나, 테스트 이름은 기준 문구(`meta.criteria`)와 같습니다.
- 버그를 고칠 때는 재현 테스트를 함께 추가합니다.
- 화면 변경은 390 · 820 · 1440 폭에서 브라우저로 확인합니다.

## 6. 문서

- `docs/` 파일명은 한글로 짓습니다. 폴더 안내용 `README.md`만 예외입니다.
- README와 `docs/`는 명사형 어체로, 꼭 필요한 내용만 적습니다.
- `docs/` 문서는 제목 아래에 버전과 수정일을 둡니다. 고치면 패치 번호와 수정일을 올립니다.
- 구조에 영향을 주는 결정은 [`docs/설계.md`](docs/설계.md) > 2에 D번호로 추가합니다. 뒤집을 때는 지우지 않고 `대체됨 → Dn`으로 표시합니다.
