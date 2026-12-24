**실행 방법**: 저장소 루트에서 `npm install` 후 `npm run report`

`progress.js` (계산만 담당)
```js
export function calcProgress(done, total) {
  if (!Number.isFinite(done) || !Number.isFinite(total) || total <= 0) {
    return "계산 불가";
  }
  return `${((done / total) * 100).toFixed(1)}%`;
}
```

`main.js` (출력만 담당, progress.js의 함수를 불러와 사용)
```js
import { calcProgress } from "./progress.js";

const teams = [
  { name: "예시 팀 A", done: 5, total: 14 },
  { name: "예시 팀 B", done: 9, total: 14 },
];

console.log("=== 수강 진도 현황 ===");
for (const team of teams) {
  console.log(`${team.name}: ${calcProgress(team.done, team.total)} (${team.done}/${team.total})`);
}
```

`package.json` (실행 스크립트)
```json
{ "scripts": { "report": "node src/stages/04-terminal-report/main.js" } }
```

**출력 예시**
```
=== 수강 진도 현황 ===
예시 팀 A: 35.7% (5/14)
예시 팀 B: 64.3% (9/14)
```

**설명**: 계산(`progress.js`)과 출력(`main.js`)을 파일로 나눠서, 계산 함수는 `export`로 내보내고 `import`로 불러왔어요. 같은 계산 함수를 다른 곳에서도 재사용할 수 있어요.
