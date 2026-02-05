/**
 * Custom hook para el UserDrawer
 */

import { useState, useEffect } from "react";
import type { User } from "../../types";
import type { UserFormData } from "./types";
import { getInitialFormData, userToFormData } from "./utils";
import * as handlers from "./handlers";

interface UseUserDrawerProps {
  user: User | null;
  mode: "view" | "edit" | "create";
  onSave?: () => void;
  onClose?: () => void;
}

export const useUserDrawer = ({
  user,
  mode,
  onSave,
  onClose,
}: UseUserDrawerProps) => {
  const isViewMode = mode === "view";
  const isEditMode = mode === "edit";
  const isCreateMode = mode === "create";

  const [formData, setFormData] = useState<UserFormData>(getInitialFormData());
  const [saving, setSaving] = useState(false);

  // Poblar formulario cuando cambie el usuario
  useEffect(() => {
    if (user) {
      setFormData(userToFormData(user));
    } else {
      setFormData(getInitialFormData());
    }
  }, [user]);

  const handleSubmitWrapper = async () => {
    try {
      setSaving(true);
      await handlers.handleSubmit(formData, isEditMode, user, onSave, onClose);
    } catch (error: any) {
      // El error ya se muestra en el handler
    } finally {
      setSaving(false);
    }
  };

  const handleResetPasswordWrapper = async () => {
    if (!user?.id) return;
    
    try {
      setSaving(true);
      await handlers.handleResetPassword(user.id);
    } catch (error: any) {
        
    } finally {
      setSaving(false);
    }
  };

  return {
    isViewMode,
    isEditMode,
    isCreateMode,
    formData,
    setFormData,
    saving,
    handleSubmit: handleSubmitWrapper,
    handleResetPassword: handleResetPasswordWrapper,
  };
};
