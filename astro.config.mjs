import { fileURLToPath } from 'node:url'
import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

const src = (dir) => fileURLToPath(new URL(`./src/${dir}`, import.meta.url))

// 배포 워크플로에서 ASTRO_BASE로 주입
export default defineConfig({
  site: 'https://poseybutter.github.io',
  base: process.env.ASTRO_BASE ?? '/react-quest',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  // tsconfig.app.json paths와 동기화 필요
  vite: {
    resolve: {
      alias: { '@assets': src('assets'), '@features': src('features'), '@layouts': src('layouts'), '@shared': src('shared'), '@stages': src('stages') },
    },
  },
  // 푸터를 가리는 개발용 도구 막대 비활성화
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
})
