/**
 * RoleProtectedRoute
 *
 * Componente wrapper para proteger rutas basadas en roles de usuario
 * Verifica si el usuario tiene permiso para acceder a una ruta específica
 *
 * Funcionamiento:
 * 1. Lee el usuario del store de autenticación
 * 2. Valida que el usuario tenga acceso a la ruta actual
 * 3. Si NO tiene acceso → Muestra AccessDenied
 * 4. Si tiene acceso → Renderiza el contenido (children)
 *
 * Uso:
 * ```tsx
 * <Route element={<RoleProtectedRoute><AdminPage /></RoleProtectedRoute>} />
 * ```
 */

import { useLocation } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";
import { hasAccess } from "../../utils/roles";
import { AccessDenied } from "../AccessDenied";

interface RoleProtectedRouteProps {
  children: React.ReactNode;
}

export function RoleProtectedRoute({ children }: RoleProtectedRouteProps) {
  // Obtener usuario del store global
  const user = useAuthStore((state) => state.user);

  // Obtener ruta actual
  const location = useLocation();

  // Validar acceso basado en el rol
  if (!hasAccess(user, location.pathname)) {
    return <AccessDenied />;
  }

  // Usuario tiene acceso: renderizar contenido protegido
  return <>{children}</>;
}
