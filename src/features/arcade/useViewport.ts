import { useEffect, useState } from 'react'

export interface Viewport {
  w: number
  h: number
}

const read = (): Viewport =>
  typeof window === 'undefined' ? { w: 1440, h: 900 } : { w: window.innerWidth, h: window.innerHeight }

export function useViewport(): Viewport {
  const [size, setSize] = useState<Viewport>(read)

  useEffect(() => {
    let raf = 0
    const onResize = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        setSize(read())
      })
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return size
}
