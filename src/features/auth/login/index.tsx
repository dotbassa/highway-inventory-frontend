import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import { authService } from '../../../services/auth.service'
import { loginSchema, type LoginFormData } from '../../../lib/validation/auth.schemas'
import { Button, Input, Alert, PasswordToggle } from '../../../components/ui'
import './styles/index.css'

/**
 * LoginPage
 * 
 * Página de inicio de sesión con diseño profesional de dos paneles:
 * - Panel izquierdo: Branding y características del sistema
 * - Panel derecho: Formulario de login
 * 
 * Características:
 * - Validación en tiempo real con Zod + React Hook Form
 * - Toggle para mostrar/ocultar contraseña
 * - Toast notification al iniciar sesión
 * - Loading state durante la autenticación
 * - Manejo de errores del backend
 */
export default function LoginPage() {
  const navigate = useNavigate()
  
  // Estado local
  const [error, setError] = useState<string>('')                // Mensaje de error del backend
  const [isLoading, setIsLoading] = useState(false)             // Loading durante login
  const [showPassword, setShowPassword] = useState(false)       // Toggle de contraseña

  // React Hook Form con validación de Zod
  const {
    register,         // Función para registrar inputs
    handleSubmit,     // Wrapper para el submit con validación
    formState: { errors },  // Errores de validación
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),  // Conecta Zod
    mode: 'onChange',                    // Valida mientras se escribe
  })

  /**
   * onSubmit
   * Maneja el envío del formulario de login
   * Solo se ejecuta si la validación de Zod pasa
   */
  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true)
      setError('')
      
      // Llamar al servicio de autenticación
      await authService.login(data)
      
      // Mostrar toast de éxito por 1 segundo
      toast.success('¡Inicio de sesión exitoso!', {
        duration: 1000,
      })
      
      // Esperar 1 segundo antes de redirigir a assets
      setTimeout(() => {
        navigate('/assets', { replace: true })  // replace: no agregar al historial
      }, 1000)
    } catch (err: any) {
      // Extraer mensaje de error del backend
      const message = err?.response?.data?.message || 
                      err?.response?.data?.detail || 
                      'Credenciales incorrectas'
      setError(message)
      toast.error(message)  // Mostrar toast de error
    } finally {
      setIsLoading(false)  // Siempre quitar loading
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Panel Izquierdo - Branding */}
        <div className="auth-panel-left">
          <div className="auth-brand">
            <div className="brand-logo">
              <Lock size={32} strokeWidth={2.5} />
            </div>
            <h1 className="brand-title">VIALPRO DATA</h1>
            <p className="brand-subtitle">Sistema de Gestión de Inventario Vial</p>
          </div>
          
          {/* Lista de características del sistema */}
          <div className="auth-features">
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <div className="feature-text">Gestión de elementos viales</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <div className="feature-text">Control de instaladores</div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <div className="feature-text">Proyectos y contratos</div>
            </div>
          </div>
        </div>

        {/* Panel Derecho - Formulario de Login */}
        <div className="auth-panel-right">
          <div className="auth-form-container">
            <div className="auth-header">
              <h2 className="auth-title">Iniciar Sesión</h2>
              <p className="auth-description">Ingresa tus credenciales para acceder</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
              {error && <Alert variant="error">{error}</Alert>}

              {/* Email Field */}
              <Input
                label="Email"
                type="email"
                placeholder="usuario@empresa.com"
                autoComplete="email"
                icon={<Mail size={20} />}
                error={errors.user_email?.message}
                disabled={isLoading}
                {...register('user_email')}
              />

              {/* Password Field */}
              <Input
                label="Contraseña"
                type={showPassword ? 'text' : 'password'}
                placeholder="Ingresa tu contraseña"
                autoComplete="current-password"
                icon={<Lock size={20} />}
                error={errors.contrasena?.message}
                disabled={isLoading}
                rightElement={
                  <PasswordToggle
                    showPassword={showPassword}
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  />
                }
                {...register('contrasena')}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                isLoading={isLoading}
                disabled={isLoading}
              >
                {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </Button>
            </form>

            <div className="auth-footer">
              <p className="footer-text">
                Sistema protegido con autenticación segura
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

