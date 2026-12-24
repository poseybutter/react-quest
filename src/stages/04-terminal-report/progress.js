export function calcProgress(done, total) {
  if (!Number.isFinite(done) || !Number.isFinite(total) || total <= 0) {
    return "계산 불가";
  }
  return `${((done / total) * 100).toFixed(1)}%`;
}
