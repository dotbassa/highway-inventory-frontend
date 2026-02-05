/**
 * Servicio para gestionar usuarios
 */

import { authApi } from "./auth.service";
import type {
  User,
  CreateUserDTO,
  UpdateUserDTO,
} from "../features/users/types";

const USERS_ENDPOINTS = {
  BASE: "/api/v1/users/",
} as const;

export const userService = {
  /**
   * Obtener todos los usuarios
   */
  getAll: async (): Promise<User[]> => {
    const response = await authApi.get<{ items: User[] }>(USERS_ENDPOINTS.BASE);
    return response.data.items;
  },

  /**
   * Obtener un usuario por ID
   */
  getById: async (id: number): Promise<User> => {
    const response = await authApi.get<User>(`${USERS_ENDPOINTS.BASE}${id}`);
    return response.data;
  },

  /**
   * Crear un nuevo usuario
   */
  create: async (data: CreateUserDTO): Promise<User> => {
    const response = await authApi.post<User>(USERS_ENDPOINTS.BASE, data);
    return response.data;
  },

  /**
   * Actualizar un usuario
   */
  update: async (id: number, data: UpdateUserDTO): Promise<User> => {
    const response = await authApi.patch<User>(
      `${USERS_ENDPOINTS.BASE}${id}`,
      data
    );
    return response.data;
  },

  /**
   * Desactivar un usuario (soft delete)
   */
  delete: async (id: number): Promise<{ message: string }> => {
    const response = await authApi.delete<{ message: string }>(
      `${USERS_ENDPOINTS.BASE}${id}`
    );
    return response.data;
  },

  /**
   * Restablecer la contraseña de un usuario
   */
  resetPassword: async (id: number): Promise<{ message: string }> => {
    const response = await authApi.post<{ message: string }>(
      `${USERS_ENDPOINTS.BASE}${id}/reset-password`
    );
    return response.data;
  },
};
