/**
 * AccessDenied - Página de acceso denegado
 * Se muestra cuando un usuario intenta acceder a una ruta sin permisos
 */

import { Box, Typography, Button, Stack, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import LockIcon from "@mui/icons-material/Lock";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HomeIcon from "@mui/icons-material/Home";

interface AccessDeniedProps {
  title?: string;
  message?: string;
}

export function AccessDenied({ 
  title = "Acceso denegado", 
  message = "No tienes permiso para acceder a esta sección" 
}: AccessDeniedProps) {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f6f8fa",
        px: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          maxWidth: 600,
          width: "100%",
          p: 6,
          textAlign: "center",
          backgroundColor: "white",
          border: "1px solid #d0d7de",
          borderRadius: 2,
        }}
      >
        {/* Icono de candado */}
        <Box
          sx={{
            display: "inline-flex",
            p: 3,
            borderRadius: "50%",
            backgroundColor: "#fff3cd",
            color: "#856404",
            mb: 3,
          }}
        >
          <LockIcon sx={{ fontSize: 64 }} />
        </Box>

        {/* Título */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            color: "#24292f",
            mb: 2,
          }}
        >
          {title}
        </Typography>

        {/* Mensaje */}
        <Typography
          variant="body1"
          sx={{
            color: "#57606a",
            mb: 4,
            lineHeight: 1.6,
          }}
        >
          {message}
        </Typography>

        {/* Botones de acción */}
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{
              borderColor: "#d0d7de",
              color: "#24292f",
              "&:hover": {
                borderColor: "#24292f",
                backgroundColor: "#f6f8fa",
              },
            }}
          >
            Volver atrás
          </Button>
          <Button
            variant="contained"
            startIcon={<HomeIcon />}
            onClick={() => navigate("/assets")}
            sx={{
              backgroundColor: "#2da44e",
              "&:hover": {
                backgroundColor: "#2c974b",
              },
            }}
          >
            Ir a Activos
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
