/**
 * Tipos TypeScript para Autenticación
 * Define las interfaces usadas en todo el sistema de auth
 */

/**
 * User
 * Representa al usuario autenticado
 */
export interface User {
  id: number
  email: string
  name: string
  rut?: string           // RUT del usuario
  role?: string          // Rol del usuario (admin, user, etc.)
  createdAt?: string     // Fecha de creación
  hasTemporaryPassword?: boolean  // Indica si el usuario debe cambiar su contraseña
}

/**
 * LoginRequest
 * Datos que se envían al backend en el login
 * 
 * ⚠️ IMPORTANTE: Los nombres deben coincidir exactamente con el backend
 * - user_email (NO "email")
 * - contrasena (NO "password")
 */
export interface LoginRequest {
  user_email: string    // Email del usuario
  contrasena: string    // Contraseña (mínimo 6 caracteres)
}

/**
 * RegisterRequest
 * Datos para registro de nuevo usuario
 * (Actualmente no se usa, pero está disponible para el futuro)
 */
export interface RegisterRequest {
  email: string
  password: string
  name: string
}

/**
 * AuthResponse
 * Respuesta del backend después de login exitoso
 * También se usa como LoginResponse en algunos lugares
 */
export interface AuthResponse {
  user: User              // Datos del usuario autenticado
  accessToken: string     // JWT token (expira rápido, ej: 15min)
}
