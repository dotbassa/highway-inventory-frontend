/**
 * Handlers para el UserDrawer
 */

import toast from "react-hot-toast";
import type { User } from "../../types";
import type { UserFormData } from "./types";
import { userService } from "../../../../services/user.service";
import { validateRUT, validateEmail } from "./utils";

export const validateForm = (formData: UserFormData, _isEditMode?: boolean): string | null => {
  if (!formData.rut.trim()) {
    return "El RUT es obligatorio";
  }
  if (!validateRUT(formData.rut)) {
    return "El RUT no tiene un formato válido (ej: 12345678-9)";
  }
  if (!formData.nombres.trim()) {
    return "Los nombres son obligatorios";
  }
  if (!formData.apellidos.trim()) {
    return "Los apellidos son obligatorios";
  }
  if (!formData.email.trim()) {
    return "El email es obligatorio";
  }
  if (!validateEmail(formData.email)) {
    return "El email no tiene un formato válido";
  }
  return null;
};

export const handleSubmit = async (
  formData: UserFormData,
  isEditMode: boolean,
  user: User | null,
  onSave?: () => void,
  onClose?: () => void
) => {
  const validationError = validateForm(formData, isEditMode);
  if (validationError) {
    toast.error(validationError);
    throw new Error(validationError);
  }

  if (isEditMode && user?.id) {
    // Actualizar usuario
    const updateData: any = {
      nombres: formData.nombres,
      apellidos: formData.apellidos,
      rol: formData.rol,
      activo: formData.activo,
    };

    // Solo enviar rut si cambió (aunque en el formulario está deshabilitado)
    if (formData.rut !== user.rut) {
      updateData.rut = formData.rut;
    }

    // Solo enviar email si cambió
    if (formData.email !== user.email) {
      updateData.email = formData.email;
    }

    await userService.update(user.id, updateData);
    toast.success("Usuario actualizado correctamente");
  } else {
    // Crear usuario - el backend genera contraseña temporal y la envía por email
    await userService.create({
        rut: formData.rut,
        nombres: formData.nombres,
        apellidos: formData.apellidos,
        email: formData.email,
        contrasena: ""
    });
    toast.success("Usuario creado. Se ha enviado una contraseña temporal al correo.");
  }

  onSave?.();
  onClose?.();
};

export const handleResetPassword = async (userId: number) => {
  await userService.resetPassword(userId);
  toast.success("Contraseña restablecida. Se ha enviado un correo con una nueva contraseña temporal.");
};
