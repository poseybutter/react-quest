import { withBase } from '@shared/lib/url'
import styles from './arcade.module.css'

/** 시작 화면의 입장 링크와 한 줄 소개 (정적 — 자바스크립트 없이 렌더) */
export function StartPanel() {
  return (
    <>
      <a href={withBase('/stages/')} className={styles.press}>
        <span className="blink">PRESS START</span>
      </a>
      <p className={styles.info}>React 실습 14단계 결과물 모음</p>
    </>
  )
}
