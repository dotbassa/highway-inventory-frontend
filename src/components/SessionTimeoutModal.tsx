/**
 * SessionTimeoutModal - Modal de advertencia de sesión inactiva
 * 
 * Muestra advertencia al usuario cuando está a punto de cerrar sesión
 * por inactividad, dándole opción de extender la sesión.
 */

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import WarningIcon from "@mui/icons-material/Warning";
import TimerIcon from "@mui/icons-material/Timer";

interface SessionTimeoutModalProps {
  open: boolean;
  countdown: number;
  onExtend: () => void;
  onLogout: () => void;
}

export function SessionTimeoutModal({
  open,
  countdown,
  onExtend,
  onLogout,
}: SessionTimeoutModalProps) {
  const minutes = Math.floor(countdown / 60);
  const seconds = countdown % 60;

  return (
    <Dialog
      open={open}
      onClose={onExtend}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" gap={1}>
          <WarningIcon color="warning" fontSize="large" />
          <Typography variant="h6" component="span">
            Sesión por expirar
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ textAlign: "center", py: 2 }}>
          <Typography variant="body1" paragraph>
            Tu sesión está por expirar debido a inactividad.
          </Typography>

          <Typography variant="body2" color="text.secondary" paragraph>
            ¿Sigues ahí? Si deseas continuar trabajando, haz clic en <strong>"Mantener sesión"</strong>.
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              my: 3,
              p: 3,
              bgcolor: "action.hover",
              borderRadius: 2,
            }}
          >
            <Box sx={{ position: "relative", display: "inline-flex" }}>
              <CircularProgress
                variant="determinate"
                value={100}
                size={120}
                thickness={2}
                sx={{ color: "action.disabled" }}
              />
              <CircularProgress
                variant="determinate"
                value={(countdown / 120) * 100}
                size={120}
                thickness={2}
                sx={{
                  position: "absolute",
                  left: 0,
                  color: countdown < 30 ? "error.main" : "warning.main",
                  transition: "color 0.3s",
                }}
              />
              <Box
                sx={{
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                }}
              >
                <TimerIcon sx={{ fontSize: 32, color: "text.secondary", mb: 1 }} />
                <Typography variant="h4" component="div" fontWeight="bold">
                  {minutes}:{seconds.toString().padStart(2, "0")}
                </Typography>
              </Box>
            </Box>

            <Typography variant="caption" color="text.secondary">
              La sesión se cerrará automáticamente
            </Typography>
          </Box>

          <Typography variant="body2" color="error.main" sx={{ fontWeight: 500 }}>
            Por seguridad, tu sesión se cerrará en {countdown} segundos
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button
          onClick={onLogout}
          variant="outlined"
          color="error"
          size="large"
          fullWidth
        >
          Cerrar sesión
        </Button>
        <Button
          onClick={onExtend}
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          autoFocus
        >
          Mantener sesión activa
        </Button>
      </DialogActions>
    </Dialog>
  );
}
