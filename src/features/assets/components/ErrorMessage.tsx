/**
 * ErrorMessage - Componente para mostrar errores de carga
 */

import { Box } from "@mui/material";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <Box
      sx={{
        p: 4,
        textAlign: "center",
        backgroundColor: "#fff3cd",
        border: "1px solid #ffc107",
        borderRadius: 2,
        mb: 2,
      }}
    >
      <Box sx={{ fontSize: "1.2rem", fontWeight: 600, mb: 1, color: "#856404" }}>
        ⚠️ Servicio no disponible
      </Box>
      <Box sx={{ color: "#856404", mb: 2 }}>
        {message}
      </Box>
      {onRetry && (
        <Box
          component="button"
          onClick={onRetry}
          sx={{
            px: 3,
            py: 1,
            backgroundColor: "#ffc107",
            color: "#000",
            border: "none",
            borderRadius: 1,
            cursor: "pointer",
            fontWeight: 600,
            "&:hover": {
              backgroundColor: "#e0a800",
            },
          }}
        >
          Reintentar
        </Box>
      )}
    </Box>
  );
}
