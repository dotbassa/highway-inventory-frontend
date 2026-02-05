import { Eye, EyeOff } from 'lucide-react'
import './styles/index.css'

interface PasswordToggleProps {
  showPassword: boolean
  onClick: () => void
  disabled?: boolean
}

export default function PasswordToggle({ showPassword, onClick, disabled }: PasswordToggleProps) {
  return (
    <button
      type="button"
      className="password-toggle"
      onClick={onClick}
      tabIndex={-1}
      disabled={disabled}
      aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
    >
      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
  )
}
