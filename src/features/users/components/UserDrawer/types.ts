/**
 * Tipos para el UserDrawer
 */

import type { User } from "../../types";

export interface UserDrawerProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  mode?: "view" | "edit" | "create";
  onSave?: () => void;
}

export interface UserFormData {
  rut: string;
  nombres: string;
  apellidos: string;
  email: string;
  password: string;
  rol: "admin" | "regular";
  activo: boolean;
}
