/** 방향키 → 다음 칸 번호. 좌우는 끝에서 반대쪽으로 돌고, 위아래는 칸이 없으면 제자리. 방향키가 아니면 undefined */
export function moveIndex(index: number, key: string, columns: number, count: number): number | undefined {
  if (key === 'ArrowLeft') return (index - 1 + count) % count
  if (key === 'ArrowRight') return (index + 1) % count
  if (key !== 'ArrowUp' && key !== 'ArrowDown') return undefined
  const next = index + (key === 'ArrowUp' ? -columns : columns)
  return next >= 0 && next < count ? next : index
}
