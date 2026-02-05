/**
 * Utilidades para manejo de roles y permisos de usuario
 */

import type { User } from "../types/auth";

/**
 * Rutas que solo pueden acceder los administradores
 */
export const ADMIN_ONLY_ROUTES = [
  "/element-types",
  "/installers",
  "/contracts",
  "/users",
  "/reports",
];

/**
 * Verifica si un usuario es administrador
 * @param user - Usuario autenticado
 * @returns true si el usuario es admin
 */
export function isAdmin(user: User | null): boolean {
  if (!user || !user.role) return false;
  return user.role.toLowerCase() === "admin";
}

/**
 * Verifica si un usuario tiene acceso a una ruta específica
 * @param user - Usuario autenticado
 * @param path - Ruta a validar
 * @returns true si el usuario puede acceder a la ruta
 */
export function hasAccess(user: User | null, path: string): boolean {
  // Si no hay usuario, no tiene acceso
  if (!user) return false;

  // Si es admin, tiene acceso a todo
  if (isAdmin(user)) return true;

  // Si no es admin, solo tiene acceso si la ruta NO está en ADMIN_ONLY_ROUTES
  return !ADMIN_ONLY_ROUTES.includes(path);
}

/**
 * Verifica si un usuario puede realizar acciones CRUD (crear, editar, eliminar)
 * @param user - Usuario autenticado
 * @returns true si el usuario puede realizar acciones CRUD
 */
export function canModify(user: User | null): boolean {
  return isAdmin(user);
}
