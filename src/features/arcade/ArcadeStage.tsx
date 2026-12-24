import { useMemo, type CSSProperties } from 'react'
import { PixelImage } from '@shared/ui/PixelImage'
import { baseStars, computeLayout } from './layout'
import { getSprites, SPRITE_SCALE } from './sprites'
import { useViewport } from './useViewport'
import styles from './arcade.module.css'

const stars = baseStars()

/** 시작 화면 배경: 밤하늘 · 타일 발판 · 떠오르는 거품 · 순찰하는 적 · 플레이어 (모두 장식) */
export function ArcadeStage() {
  const { w, h } = useViewport()
  const layout = useMemo(() => computeLayout(w, h), [w, h])
  const sprites = getSprites()

  const stageStyle: CSSProperties = {
    width: layout.stageW,
    height: layout.stageH,
    transform: `scale(${layout.k})`,
  }

  return (
    <div className={styles.bg} aria-hidden="true" data-orientation={layout.orientation}>
      {stars.map((s, i) => (
        <i
          key={i}
          className={styles.star}
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, background: s.color, animationDelay: s.delay }}
        />
      ))}

      <div className={styles.stage} style={stageStyle}>
        {layout.runs.map((r, i) => (
          <div
            key={i}
            className={r.kind === 'wall' ? styles.wall : styles.plat}
            style={{ left: r.left, top: r.top, width: r.width, height: r.height }}
          />
        ))}

        {layout.items.map((it, i) => (
          <div key={i} className={styles.item} style={{ left: it.left, top: it.top, animationDelay: it.delay }}>
            <PixelImage sprite={it.kind === 'star' ? sprites.star : sprites.coffee} scale={SPRITE_SCALE.item} />
            <span className={styles.points}>+{it.points}</span>
          </div>
        ))}

        {layout.enemies.map((e, i) => (
          <div
            key={i}
            className={styles.patrol}
            style={
              {
                left: e.left,
                top: e.top,
                '--span': `${e.width}px`,
                '--speed': e.speed,
                animationDelay: e.delay,
              } as CSSProperties
            }
          >
            <div className={styles.walker}>
              <PixelImage sprite={sprites.enemyA} scale={SPRITE_SCALE.enemy} className={styles.frameA} />
              <PixelImage sprite={sprites.enemyB} scale={SPRITE_SCALE.enemy} className={`${styles.frameB} ${styles.over}`} />
            </div>
          </div>
        ))}

        {layout.bubbles.map((b, i) => (
          <div
            key={i}
            className={styles.bubble}
            data-tint={b.tint}
            style={
              {
                left: b.left,
                top: b.top,
                width: b.size,
                height: b.size,
                '--rise': `${b.rise}px`,
                animationDuration: b.dur,
                animationDelay: b.delay,
              } as CSSProperties
            }
          >
            {b.trapped && (
              <PixelImage
                sprite={sprites.trapped}
                scale={SPRITE_SCALE.trapped}
                className={styles.trapped}
                style={{ animationDelay: b.wdelay }}
              />
            )}
          </div>
        ))}

        <div className={styles.mascot} style={{ left: layout.mascot.left, top: layout.mascot.top }}>
          <PixelImage sprite={sprites.mascot} scale={SPRITE_SCALE.mascot} />
        </div>

        <div className={styles.player} style={{ left: layout.player.left, top: layout.player.top }}>
          <PixelImage sprite={sprites.player} scale={SPRITE_SCALE.player} />
        </div>
      </div>
    </div>
  )
}
