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
