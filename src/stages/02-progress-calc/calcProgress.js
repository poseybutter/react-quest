export function calcProgress(done, total) {
  if (!Number.isFinite(done) || !Number.isFinite(total) || total <= 0) {
    return "계산 불가";
  }
  const rate = (done / total) * 100;
  return `${rate.toFixed(1)}%`;
}
