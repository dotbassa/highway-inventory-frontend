import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";
import { isTokenExpired } from "../../utils/jwt";

/**
 * ProtectedRoute
 *
 * Componente wrapper para proteger rutas que requieren autenticación
 * Verifica si el usuario está autenticado Y si el token es válido
 *
 * Funcionamiento:
 * 1. Lee el estado de autenticación del store (Zustand)
 * 2. Valida que el token no haya expirado
 * 3. Si NO está autenticado O token expirado → Redirige a /login y limpia sesión
 * 4. Si está autenticado y token válido → Renderiza el contenido (children)
 *
 * Uso:
 * ```tsx
 * <Route element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
 * ```
 *
 * O con React Router v6:
 * ```tsx
 * <Route element={<ProtectedRoute />}>
 *   <Route path="/dashboard" element={<Dashboard />} />
 * </Route>
 * ```
 */
interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  // Obtener estado de autenticación del store global
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  // Obtener ubicación actual para poder volver después del login
  const location = useLocation();

  // Validar que el token no haya expirado
  if (isAuthenticated && isTokenExpired(accessToken)) {
    // Token expirado: limpiar sesión
    logout();
  }

  // Si no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }} // Guardar de dónde venía para redirigir después
        replace // No agregar al historial del navegador
      />
    );
  }

  // Si el usuario tiene contraseña temporal, redirigir a verificación
  if (user?.hasTemporaryPassword && location.pathname !== "/verify" && location.pathname !== "/verificar") {
    return <Navigate to="/verify" replace />;
  }

  // Usuario autenticado: renderizar contenido protegido
  return <>{children}</>;
}
