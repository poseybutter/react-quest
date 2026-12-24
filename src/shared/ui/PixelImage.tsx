import type { CSSProperties } from 'react'
import type { SpriteImage } from '../lib/pixel'

interface PixelImageProps {
  sprite: SpriteImage
  /** 셀 1개를 화면 몇 px 로 그릴지 */
  scale: number
  className?: string
  style?: CSSProperties
}

/** 스프라이트를 선명하게 확대해 보여주는 장식용 이미지 */
export function PixelImage({ sprite, scale, className, style }: PixelImageProps) {
  const size = { width: sprite.w * scale, height: sprite.h * scale }
  if (!sprite.url) return <span aria-hidden="true" className={className} style={{ display: 'block', ...size, ...style }} />
  return (
    <img
      src={sprite.url}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={className}
      style={{ display: 'block', imageRendering: 'pixelated', ...size, ...style }}
    />
  )
}
