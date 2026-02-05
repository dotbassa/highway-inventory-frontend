/**
 * ComingSoon - Página "En construcción" estilo GitHub
 * Para páginas que aún no están implementadas
 */

import { Box, Typography, Button, Stack, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ConstructionIcon from "@mui/icons-material/Construction";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HomeIcon from "@mui/icons-material/Home";

interface ComingSoonProps {
  title?: string;
  subtitle?: string;
}

export function ComingSoon({ 
  title = "Página en construcción", 
  subtitle = "Estamos trabajando en esta funcionalidad" 
}: ComingSoonProps) {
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
        {/* Icono de construcción animado */}
        <Box
          sx={{
            display: "inline-flex",
            p: 3,
            borderRadius: "50%",
            backgroundColor: "#fff8e1",
            mb: 3,
            animation: "bounce 2s infinite",
            "@keyframes bounce": {
              "0%, 100%": {
                transform: "translateY(0)",
              },
              "50%": {
                transform: "translateY(-10px)",
              },
            },
          }}
        >
          <ConstructionIcon sx={{ fontSize: 64, color: "#ff9800" }} />
        </Box>

        {/* Título principal */}
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 600,
            color: "#24292f",
            mb: 2,
          }}
        >
          {title}
        </Typography>

        {/* Subtítulo */}
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            mb: 4,
            fontSize: "1.1rem",
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </Typography>

        {/* Ilustración ASCII estilo GitHub */}
        <Box
          component="pre"
          sx={{
            fontFamily: "monospace",
            fontSize: "0.75rem",
            color: "#8b949e",
            backgroundColor: "#f6f8fa",
            p: 2,
            borderRadius: 1,
            mb: 4,
            overflow: "hidden",
            lineHeight: 1.2,
          }}
        >
          {`    ___________
   /\\          \\
  /  \\  🚧 WIP  \\
 /    \\_________\\
 \\    /         /
  \\  /   Code   /
   \\/___________/`}
        </Box>

        {/* Mensaje adicional */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Mientras tanto, puedes explorar otras secciones de la aplicación.
        </Typography>

        {/* Botones de navegación */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
        >
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderColor: "#d0d7de",
              color: "#24292f",
              "&:hover": {
                borderColor: "#8b949e",
                backgroundColor: "#f6f8fa",
              },
            }}
          >
            Volver atrás
          </Button>
          <Button
            variant="contained"
            startIcon={<HomeIcon />}
            onClick={() => navigate("/dashboard")}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              backgroundColor: "#2da44e",
              "&:hover": {
                backgroundColor: "#2c974b",
              },
            }}
          >
            Ir al Dashboard
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
