import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User } from "../types/auth";
import { secureClear } from "../utils/secureStorage";

/**
 * AuthState Interface
 * Define la estructura del estado de autenticación global
 */
interface AuthState {
  // Estado
  user: User | null; // Datos del usuario autenticado
  accessToken: string | null; // Token JWT para autenticación
  isAuthenticated: boolean; // Flag de autenticación

  // Acciones para modificar el estado
  setAuth: (user: User, accessToken: string) => void;
  setAccessToken: (token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

/**
 * useAuthStore
 * Store global de autenticación usando Zustand con persistencia
 *
 * SEGURIDAD:
 * - Usa sessionStorage en lugar de localStorage (se borra al cerrar navegador)
 * - Los tokens solo persisten durante la sesión del navegador
 * - Al cerrar el navegador, se eliminan automáticamente
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // Estado inicial vacío (usuario no autenticado)
      user: null,
      accessToken: null,
      isAuthenticated: false,

      /**
       * setAuth
       * Establece la autenticación del usuario después del login
       * @param user - Datos del usuario
       * @param accessToken - Token de acceso
       */
      setAuth: (user, accessToken) => {
        set({
          user,
          accessToken,
          isAuthenticated: true,
        });
      },

      /**
       * setAccessToken
       * Alias consistente con la interfaz AuthState para actualizar el accessToken
       * @param token - Nuevo token de acceso
       */
      setAccessToken: (token: string) => {
        set({ accessToken: token });
      },

      /**
       * logout
       * Limpia todo el estado y cierra la sesión del usuario
       */
      logout: () => {
        // Limpiar storage seguro
        secureClear();

        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
        });
      },

      /**
       * updateUser
       * Actualiza parcialmente los datos del usuario
       * @param userData - Datos a actualizar
       */
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      // Configuración de persistencia
      name: "auth-storage", // Nombre de la key en sessionStorage
      storage: createJSONStorage(() => sessionStorage), // Usar sessionStorage (más seguro)

      // Solo persiste estos campos (no persiste funciones)
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
