import { z } from "zod";

/**
 * Schemas de Validación con Zod
 * Define las reglas de validación para formularios de autenticación
 * Zod valida en runtime y TypeScript infiere los tipos automáticamente
 */

/**
 * loginSchema
 * Validación para el formulario de login
 *
 * ⚠️ IMPORTANTE: Los nombres deben coincidir con el backend:
 * - user_email (NO "email")
 * - contrasena (NO "password")
 */
export const loginSchema = z.object({
  user_email: z
    .string()
    .min(1, "El email es requerido") // No puede estar vacío
    .email("Email inválido"), // Debe ser formato email válido
  contrasena: z.string(),
});

/**
 * registerSchema
 * Validación para el formulario de registro
 * (Actualmente no se usa, pero disponible para el futuro)
 */
export const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "El nombre debe tener al menos 2 caracteres")
      .max(50, "El nombre es demasiado largo"),
    email: z.string().min(1, "El email es requerido").email("Email inválido"),
    password: z.string().max(100, "La contraseña es demasiado larga"),
    confirmPassword: z.string().min(1, "Confirma tu contraseña"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
