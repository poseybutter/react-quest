import type { CSSProperties } from 'react'
import type { SpriteImage } from '../lib/pixel'

interface PixelImageProps {
  sprite: SpriteImage
  scale: number
  className?: string
  style?: CSSProperties
}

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
