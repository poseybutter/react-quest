/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs'
import { getViteConfig } from 'astro/config'
import type { Plugin } from 'vite'

/**
 * `*.css?raw` 를 파일 원문 그대로 문자열로 내보낸다 (테스트 전용).
 * vitest 의 CSS 처리가 ?raw 를 빈 문자열로 바꿔서, 풀이 탭에 보이는 CSS 가 비어 보이는 문제를 막는다.
 */
function rawCss(): Plugin {
  const PREFIX = '\0raw-css:'
  return {
    name: 'react-quest:raw-css',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      const [file, query] = source.split('?')
      if (!file.endsWith('.css') || !query?.split('&').includes('raw')) return null
      const resolved = await this.resolve(file, importer, { ...options, skipSelf: true })
      // 가상 id 가 .css 로 끝나면 CSS 처리가 다시 걸리므로 .js 를 붙인다
      return resolved ? `${PREFIX}${resolved.id}.js` : null
    },
    load(id) {
      if (!id.startsWith(PREFIX)) return null
      return `export default ${JSON.stringify(readFileSync(id.slice(PREFIX.length, -'.js'.length), 'utf8'))}`
    },
  }
}

export default getViteConfig({
  plugins: [rawCss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
