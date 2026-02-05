import { forwardRef } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import './styles/index.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: ReactNode
  rightElement?: ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, rightElement, className = '', ...props }, ref) => {
    return (
      <div className="form-field">
        {label && <label className="field-label">{label}</label>}
        
        <div className="input-group">
          {icon && <span className="input-icon">{icon}</span>}
          
          <input
            ref={ref}
            className={`field-input ${error ? 'field-input-error' : ''} ${className}`.trim()}
            {...props}
          />
          
          {rightElement && rightElement}
        </div>
        
        {error && <span className="field-error">{error}</span>}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
