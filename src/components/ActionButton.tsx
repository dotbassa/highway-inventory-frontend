/**
 * ActionButton - Botón de acción reutilizable y estilizado
 * 
 * Componente de botón mejorado con variantes, iconos, colores y estados.
 * Perfecto para acciones principales como crear, guardar, eliminar, etc.
 */

import { Button, type ButtonProps } from "@mui/material";
import { styled } from "@mui/material/styles";

interface ActionButtonProps extends Omit<ButtonProps, "variant"> {
  /**
   * Variante del botón que define el color y estilo
   */
  variant?: "create" | "edit" | "delete" | "primary" | "secondary";
  /**
   * Si está cargando, muestra un spinner
   */
  loading?: boolean;
}

/**
 * Botón estilizado con gradientes y efectos hover
 */
const StyledButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "buttonVariant" && prop !== "loading",
})<{ buttonVariant: ActionButtonProps["variant"]; loading?: boolean }>(
  ({ theme, buttonVariant, loading }) => {
    // Definir colores según la variante
    const variantStyles = {
      create: {
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
        color: theme.palette.primary.contrastText,
        "&:hover": {
          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
          transform: "translateY(-2px)",
          boxShadow: `0 8px 16px ${theme.palette.primary.main}40`,
        },
      },
      edit: {
        background: `linear-gradient(135deg, ${theme.palette.info.main} 0%, ${theme.palette.info.dark} 100%)`,
        color: theme.palette.info.contrastText,
        "&:hover": {
          background: `linear-gradient(135deg, ${theme.palette.info.dark} 0%, ${theme.palette.info.main} 100%)`,
          transform: "translateY(-2px)",
          boxShadow: `0 8px 16px ${theme.palette.info.main}40`,
        },
      },
      delete: {
        background: `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.error.dark} 100%)`,
        color: theme.palette.error.contrastText,
        "&:hover": {
          background: `linear-gradient(135deg, ${theme.palette.error.dark} 0%, ${theme.palette.error.main} 100%)`,
          transform: "translateY(-2px)",
          boxShadow: `0 8px 16px ${theme.palette.error.main}40`,
        },
      },
      primary: {
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
        color: theme.palette.primary.contrastText,
        "&:hover": {
          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
          transform: "translateY(-2px)",
          boxShadow: `0 8px 16px ${theme.palette.primary.main}40`,
        },
      },
      secondary: {
        background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
        color: theme.palette.secondary.contrastText,
        "&:hover": {
          background: `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, ${theme.palette.secondary.main} 100%)`,
          transform: "translateY(-2px)",
          boxShadow: `0 8px 16px ${theme.palette.secondary.main}40`,
        },
      },
    };

    return {
      ...variantStyles[buttonVariant || "primary"],
      padding: "10px 24px",
      fontSize: "0.95rem",
      fontWeight: 600,
      textTransform: "none",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      position: "relative",
      overflow: "hidden",
      ...(loading && {
        pointerEvents: "none",
        opacity: 0.7,
      }),
      "&:active": {
        transform: "translateY(0)",
      },
      "&:disabled": {
        background: theme.palette.action.disabledBackground,
        color: theme.palette.action.disabled,
      },
      // Efecto de brillo al pasar el mouse
      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: "-100%",
        width: "100%",
        height: "100%",
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
        transition: "left 0.5s",
      },
      "&:hover::before": {
        left: "100%",
      },
    };
  }
);

/**
 * ActionButton Component
 * 
 * @example
 * // Botón para crear
 * <ActionButton variant="create" startIcon={<AddIcon />}>
 *   Crear Nuevo
 * </ActionButton>
 * 
 * @example
 * // Botón con loading
 * <ActionButton variant="primary" loading={isLoading}>
 *   Guardar
 * </ActionButton>
 */
export function ActionButton({
  variant = "primary",
  loading = false,
  disabled,
  children,
  ...props
}: ActionButtonProps) {
  return (
    <StyledButton
      buttonVariant={variant}
      loading={loading}
      disabled={disabled || loading}
      {...props}
    >
      {children}
    </StyledButton>
  );
}
