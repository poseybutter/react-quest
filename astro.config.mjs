import { fileURLToPath } from 'node:url'
import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

const src = (dir) => fileURLToPath(new URL(`./src/${dir}`, import.meta.url))

// GitHub Pages 프로젝트 사이트: https://poseybutter.github.io/react-quest/
// 저장소 이름이 다르면 배포 워크플로가 ASTRO_BASE 로 덮어쓴다.
export default defineConfig({
  site: 'https://poseybutter.github.io',
  base: process.env.ASTRO_BASE ?? '/react-quest',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  // 경로 별칭 — tsconfig.app.json 의 paths 와 같이 수정
  vite: {
    resolve: {
      alias: { '@features': src('features'), '@layouts': src('layouts'), '@shared': src('shared'), '@stages': src('stages') },
    },
  },
  // 개발 서버 하단에 뜨는 Astro 도구 막대 끔 (푸터를 가림, 배포본에는 원래 없음)
  devToolbar: { enabled: false },
  // 링크에 마우스를 올리거나 포커스하면 다음 페이지를 미리 받아 둔다
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
})
