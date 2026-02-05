/**
 * Tipos de datos para el módulo de Usuarios
 */

export interface User {
  id: number;
  rut: string;
  nombres: string;
  apellidos: string;
  email: string;
  rol: "admin" | "regular";
  activo: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateUserDTO {
  rut: string;
  nombres: string;
  apellidos: string;
  email: string;
  contrasena: string;
}

export interface UpdateUserDTO {
  nombres?: string;
  apellidos?: string;
  email?: string;
  contrasena?: string;
  rol?: "admin" | "regular";
  activo?: boolean;
}
