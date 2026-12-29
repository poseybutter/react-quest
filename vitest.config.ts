/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs'
import { getViteConfig } from 'astro/config'
import type { Plugin } from 'vite'

/** ?raw CSS가 빈 문자열로 바뀌는 문제 우회 */
function rawCss(): Plugin {
  const PREFIX = '\0raw-css:'
  return {
    name: 'react-quest:raw-css',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      const [file, query] = source.split('?')
      if (!file.endsWith('.css') || !query?.split('&').includes('raw')) return null
      const resolved = await this.resolve(file, importer, { ...options, skipSelf: true })
      // CSS 재처리 방지용 .js 확장자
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
    include: ['src/**/*.test.{ts,tsx}', 'src/stages/**/*.test.{js,jsx}'],
  },
})
