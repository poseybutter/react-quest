// 모의 수강 기록: 섹션 3개 중 1개만 완료
export const sections = [
  { id: 1, title: "시작", completed: true },
  { id: 2, title: "자바스크립트 기본", completed: false },
  { id: 3, title: "자바스크립트 심화", completed: false },
];

// 수강 기록을 불러오는 척하는 함수 (shouldFail=true면 실패)
export function fetchRecords(shouldFail = false, delayMs = 100) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error("network error"));
      // 원본 배열을 건드리지 않도록 복사본을 넘긴다
      else resolve(sections.map((s) => ({ ...s })));
    }, delayMs);
  });
}

// 아직 듣지 않은 섹션 제목만 뽑기 (filter + map, 원본 불변)
export async function getRemainingTitles(shouldFail = false, delayMs = 100) {
  try {
    const records = await fetchRecords(shouldFail, delayMs);
    return records.filter((s) => !s.completed).map((s) => s.title);
  } catch {
    return "기록을 불러올 수 없어요";
  }
}
