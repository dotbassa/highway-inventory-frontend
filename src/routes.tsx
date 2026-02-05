import { Route, Routes, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { RoleProtectedRoute } from "./components/auth/RoleProtectedRoute";
import { AuthenticatedLayout } from "./components/layouts/AuthenticatedLayout";
import LoginPage from "./features/auth/login";
import VerifyPage from "./features/auth/verify";
//import DashboardPage from "./features/dashboard/DashboardPage";
import ElementTypesPage from "./features/elementTypes";
import InstallersPage from "./features/installers";
import ContractsPage from "./features/contracts";
import GenerateReportsPage from "./features/assets/report";
import AssetsPage from "./features/assets";
import UsersPage from "./features/users";
import { useAuthStore } from "./stores/authStore";

export function AppRoutes() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <Routes>
      {/* Rutas públicas */}
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/assets" replace /> : <LoginPage />
        }
      />
      <Route path="/verificar" element={<VerifyPage />} />
      <Route path="/verify" element={<VerifyPage />} />

      {/* Rutas protegidas */}
      <Route
        element={
          <ProtectedRoute>
            <AuthenticatedLayout />
          </ProtectedRoute>
        }
      >
        {/* Ruta accesible para todos los usuarios autenticados */}
        <Route path="/assets" element={<AssetsPage />} />
        
        {/* Rutas solo para administradores */}
        <Route path="/element-types" element={
          <RoleProtectedRoute>
            <ElementTypesPage />
          </RoleProtectedRoute>
        } />
        <Route path="/installers" element={
          <RoleProtectedRoute>
            <InstallersPage />
          </RoleProtectedRoute>
        } />
        <Route path="/contracts" element={
          <RoleProtectedRoute>
            <ContractsPage />
          </RoleProtectedRoute>
        } />
        <Route path="/users" element={
          <RoleProtectedRoute>
            <UsersPage />
          </RoleProtectedRoute>
        } />
        <Route path="/reports" element={
          <RoleProtectedRoute>
            <GenerateReportsPage />
          </RoleProtectedRoute>
        } />
      </Route>

      {/* Redirección por defecto */}
      <Route
        path="/"
        element={
          <Navigate to={isAuthenticated ? "/assets" : "/login"} replace />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
