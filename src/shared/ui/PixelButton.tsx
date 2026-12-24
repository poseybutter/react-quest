import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { withBase } from '../lib/url'
import styles from './ui.module.css'

interface CommonProps {
  children: ReactNode
  size?: 'normal' | 'small'
  variant?: 'primary' | 'ghost'
  className?: string
}

type ButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & { to?: undefined }
type LinkProps = CommonProps & { to: string; disabled?: boolean; onClick?: () => void; 'aria-label'?: string }

function classes({ size = 'normal', variant = 'primary', className }: CommonProps): string {
  return [styles.key, size === 'small' && styles.small, variant === 'ghost' && styles.ghost, className].filter(Boolean).join(' ')
}

/** 아케이드 키 모양 버튼. `to`(사이트 내부 경로)가 있으면 일반 링크(<a>)로 렌더 — 페이지 이동은 브라우저가 처리 */
export function PixelButton(props: ButtonProps | LinkProps) {
  if (props.to !== undefined) {
    const { to, disabled, onClick, children, 'aria-label': ariaLabel } = props
    // 비활성 링크는 이동하지 않는 span 으로 대체 (접근성: aria-disabled)
    if (disabled) {
      return (
        <span role="link" aria-disabled="true" aria-label={ariaLabel} className={classes(props)}>
          {children}
        </span>
      )
    }
    return (
      <a href={withBase(to)} onClick={onClick} aria-label={ariaLabel} className={classes(props)}>
        {children}
      </a>
    )
  }
  const { children, size, variant, className, type = 'button', ...rest } = props
  return (
    <button type={type} className={classes({ children, size, variant, className })} {...rest}>
      {children}
    </button>
  )
}
