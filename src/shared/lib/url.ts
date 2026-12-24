/**
 * 사이트 내부 경로 → base(`/react-quest`)가 붙은 실제 주소.
 * 예) withBase('/stage/05/') → '/react-quest/stage/05/'
 */
export function withBase(path: string, base: string = import.meta.env.BASE_URL): string {
  const root = base.replace(/\/$/, '')
  return `${root}${path.startsWith('/') ? path : `/${path}`}`
}
