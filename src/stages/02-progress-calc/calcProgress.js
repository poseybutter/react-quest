/**
 * 수강률을 소수점 첫째 자리까지 문자열로 돌려준다.
 * @param {number} done  완료한 섹션 수
 * @param {number} total 전체 섹션 수
 * @returns {string} 예) "35.7%", 전체가 0이면 "계산 불가"
 */
export function calcProgress(done, total) {
  if (!Number.isFinite(done) || !Number.isFinite(total) || total <= 0) {
    return "계산 불가";
  }
  const rate = (done / total) * 100;
  return `${rate.toFixed(1)}%`;
}
