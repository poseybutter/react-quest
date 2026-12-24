/** 배포 경로(base) 추가 */
export function withBase(path: string, base: string = import.meta.env.BASE_URL): string {
  const root = base.replace(/\/$/, '')
  return `${root}${path.startsWith('/') ? path : `/${path}`}`
}
