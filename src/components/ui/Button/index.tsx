import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './styles/index.css'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  isLoading?: boolean
  fullWidth?: boolean
}

export default function Button({
  children,
  variant = 'primary',
  isLoading = false,
  fullWidth = false,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseClass = variant === 'secondary' ? 'btn-secondary' : 'btn'
  const widthClass = fullWidth ? 'btn-full-width' : ''
  const classes = `${baseClass} ${widthClass} ${className}`.trim()

  return (
    <button
      className={classes}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="3" strokeLinecap="round" strokeDasharray="60" strokeDashoffset="15" />
        </svg>
      )}
      {children}
    </button>
  )
}
