```js
export const sections = [
  { id: 1, title: "시작", completed: true },
  { id: 2, title: "자바스크립트 기본", completed: false },
  { id: 3, title: "자바스크립트 심화", completed: false },
];

export function fetchRecords(shouldFail = false, delayMs = 100) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error("network error"));
      else resolve(sections.map((s) => ({ ...s })));
    }, delayMs);
  });
}

export async function getRemainingTitles(shouldFail = false, delayMs = 100) {
  try {
    const records = await fetchRecords(shouldFail, delayMs);
    return records.filter((s) => !s.completed).map((s) => s.title);
  } catch {
    return "기록을 불러올 수 없어요";
  }
}
```

**실행 결과** (`node src/stages/03-remaining-sections/cli.js`)
- 성공: `자바스크립트 기본, 자바스크립트 심화`
- 실패: `기록을 불러올 수 없어요`
- 원본 유지: `3개 중 1개 완료`

**설명**: 섹션 3개 중 1개를 완료로 두고, `filter`로 미완료만 거른 뒤 `map`으로 제목만 뽑았어요. `filter`/`map`은 원본을 바꾸지 않고, 불러올 때도 복사본(`{ ...s }`)을 넘겨서 원본 배열이 변하지 않아요. Promise가 reject되면 `try/catch`에서 실패 메시지를 돌려줘요.
