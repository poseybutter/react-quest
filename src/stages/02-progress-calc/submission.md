```js
export function calcProgress(done, total) {
  if (!Number.isFinite(done) || !Number.isFinite(total) || total <= 0) {
    return "계산 불가";
  }
  const rate = (done / total) * 100;
  return `${rate.toFixed(1)}%`;
}
```

**실행 결과** (`node src/stages/02-progress-calc/cli.js`)
- `calcProgress(5, 14)` → `35.7%`
- `calcProgress(0, 0)` → `계산 불가`
- `calcProgress(14, 14)` → `100.0%`

**설명**: 0으로 나누면 `Infinity`/`NaN`이 되므로 전체가 0 이하이거나 숫자가 아닐 때를 먼저 걸러서 "계산 불가"를 돌려줘요. 소수점은 `toFixed(1)`로 맞췄어요.
