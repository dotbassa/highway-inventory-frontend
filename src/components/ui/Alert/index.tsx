import type { ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'
import './styles/index.css'

interface AlertProps {
  children: ReactNode
  variant?: 'error' | 'success' | 'warning' | 'info'
}

export default function Alert({ children, variant = 'error' }: AlertProps) {
  return (
    <div className={`alert alert-${variant}`}>
      <AlertCircle size={18} />
      <span>{children}</span>
    </div>
  )
}
