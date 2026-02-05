/**
 * Utilidades para el UserDrawer
 */

import type { User } from "../../types";
import type { UserFormData } from "./types";

export const getInitialFormData = (): UserFormData => ({
  rut: "",
  nombres: "",
  apellidos: "",
  email: "",
  password: "",
  rol: "regular",
  activo: true,
});

export const userToFormData = (user: User): UserFormData => ({
  rut: user.rut,
  nombres: user.nombres,
  apellidos: user.apellidos,
  email: user.email,
  password: "", // No se muestra la contraseña
  rol: user.rol,
  activo: user.activo,
});

/**
 * Validar formato de RUT chileno
 */
export const validateRUT = (rut: string): boolean => {
  // Formato: 12345678-9
  const rutRegex = /^\d{7,8}-[\dkK]$/;
  return rutRegex.test(rut);
};

/**
 * Validar email
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
