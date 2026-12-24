/** 좌우 순환, 상하 범위 밖은 제자리 */
export function moveIndex(index: number, key: string, columns: number, count: number): number | undefined {
  if (key === 'ArrowLeft') return (index - 1 + count) % count
  if (key === 'ArrowRight') return (index + 1) % count
  if (key !== 'ArrowUp' && key !== 'ArrowDown') return undefined
  const next = index + (key === 'ArrowUp' ? -columns : columns)
  return next >= 0 && next < count ? next : index
}
