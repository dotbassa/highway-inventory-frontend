import axios, { AxiosError } from "axios";
import type { InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../stores/authStore";
import type { AuthResponse, LoginRequest, User } from "../types/auth";
import { API_BASE_URL, AUTH_ENDPOINTS } from "../config/api.config";
import { decodeJWT, isTokenExpired } from "../utils/jwt";

// Crear instancia de axios
export const authApi = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
});

// Request interceptor: agregar token y manejar Content-Type
authApi.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().accessToken;

    // Validar que el token exista y no esté expirado
    if (token) {
      if (isTokenExpired(token)) {
        useAuthStore.getState().logout();

        // Redirigir al login si no estamos ya ahí
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }

        // Rechazar la petición
        return Promise.reject(new Error("Token expirado"));
      }

      // Token válido - agregarlo al header
      if (config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    // ✅ CRÍTICO: Detectar FormData y NO establecer Content-Type
    // Axios automáticamente establecerá 'multipart/form-data' con boundary
    if (config.data && config.data instanceof FormData) {
      // Eliminar cualquier Content-Type previo para FormData
      if (config.headers && config.headers["Content-Type"]) {
        delete config.headers["Content-Type"];
      }
    } else {
      // Para JSON y otros casos
      if (config.headers && !config.headers["Content-Type"]) {
        config.headers["Content-Type"] = "application/json";
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: manejar errores 401/403 y logging detallado
authApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // Si hay error 401 o 403, hacer logout automáticamente
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Limpiar el store y redirigir al login
      useAuthStore.getState().logout();

      // Redirigir al login (solo si no estamos ya en /login)
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

/**
 * Transforma la respuesta del backend al formato interno
 * El backend envía: { access_token, token_type }
 * Necesitamos: { user, accessToken, refreshToken }
 */
function transformBackendAuthResponse(backendData: any): AuthResponse {
  const accessToken = backendData.access_token || backendData.accessToken;

  if (!accessToken) {
    throw new Error("No se recibió access_token del backend");
  }

  // Decodificar el token para extraer información del usuario
  const payload = decodeJWT(accessToken);

  if (!payload) {
    throw new Error("No se pudo decodificar el token JWT");
  }

  // Construir el objeto User desde el payload del token
  const user: User = {
    id: payload.user_id || payload.sub || payload.id || 0,
    name: payload.user_name || payload.name || "Usuario",
    email: payload.user_email || payload.email || "",
    rut: payload.user_rut || payload.rut || "",
    role: payload.user_role || payload.role || "user",
    createdAt: payload.created_at || new Date().toISOString(),
    hasTemporaryPassword: payload.has_temporary_password || false,
  };

  return {
    user,
    accessToken,
  };
}

// Auth service functions
export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      const { data: backendData } = await authApi.post(
        AUTH_ENDPOINTS.LOGIN,
        credentials
      );

      // Transformar respuesta del backend al formato interno
      const authData = transformBackendAuthResponse(backendData);

      // Guardar en el store
      useAuthStore.getState().setAuth(authData.user, authData.accessToken);

      return authData;
    } catch (error: any) {
      throw error;
    }
  },

  async logout(): Promise<void> {
    try {
      // Backend no tiene endpoint de logout
      // Solo limpiamos el estado local
    } catch (error) {
      // Ignorar errores
    } finally {
      useAuthStore.getState().logout();
    }
  },
};
