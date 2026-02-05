/**
 * Página de verificación de cuenta y cambio de contraseña inicial
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  InputAdornment,
  IconButton,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LockResetIcon from "@mui/icons-material/LockReset";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import toast from "react-hot-toast";
import { useAuthStore } from "../../../stores/authStore";
import { authApi } from "../../../services/auth.service";

export default function VerifyPage() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const [formData, setFormData] = useState({
    temporalPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    temporal: false,
    new: false,
    confirm: false,
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  // Si no hay usuario, redirigir al login
  if (!user) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: 2,
        }}
      >
        <Paper elevation={6} sx={{ maxWidth: 450, width: "100%", p: 4, borderRadius: 2 }}>
          <Stack spacing={3} alignItems="center">
            <LockResetIcon sx={{ fontSize: 48, color: "primary.main" }} />
            <Typography variant="h5" fontWeight="bold" textAlign="center">
              Sesión No Iniciada
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Debes iniciar sesión con tu contraseña temporal antes de cambiarla.
            </Typography>
            <Button variant="contained" onClick={() => navigate("/login")} fullWidth>
              Ir al Login
            </Button>
          </Stack>
        </Paper>
      </Box>
    );
  }

  // Si el cambio fue exitoso, mostrar pantalla de éxito
  if (successMessage) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: 2,
        }}
      >
        <Paper elevation={6} sx={{ maxWidth: 500, width: "100%", p: 5, borderRadius: 2 }}>
          <Stack spacing={3} alignItems="center">
            <CheckCircleIcon sx={{ fontSize: 80, color: "success.main" }} />
            <Typography variant="h4" fontWeight="bold" textAlign="center" color="success.main">
              ¡Contraseña Actualizada!
            </Typography>
            <Typography variant="body1" color="text.secondary" textAlign="center">
              Tu contraseña ha sido cambiada exitosamente.
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Tu sesión se cerrará automáticamente en unos momentos para que puedas iniciar sesión con tu nueva contraseña.
            </Typography>
          </Stack>
        </Paper>
      </Box>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!formData.temporalPassword.trim()) {
      toast.error("Ingresa la contraseña temporal");
      return;
    }

    if (!formData.newPassword.trim()) {
      toast.error("Ingresa la nueva contraseña");
      return;
    }

    if (formData.newPassword.length < 8) {
      toast.error("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    if (!/\d/.test(formData.newPassword)) {
      toast.error("La contraseña debe contener al menos un número");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    try {
        
        // Primero obtener el usuario completo por RUT para tener el ID real
      const userResponse = await authApi.get(`/api/v1/users/rut/${user.rut}`);
      const realUserId = userResponse.data.id;
      

      if (!user.rut) {
        toast.error("Debes iniciar sesión primero con tu contraseña temporal");
        setLoading(false);
        return;
      }
      
      

      // Cambiar contraseña usando el ID real
      await authApi.post(`/api/v1/auth/${realUserId}/change-password`, {
        current_password: formData.temporalPassword,
        new_password: formData.newPassword,
      });

      // Mostrar pantalla de éxito
      setSuccessMessage(true);
      
      // Esperar 4 segundos antes de cerrar sesión y redirigir
      setTimeout(() => {
        logout();
        navigate("/login");
      }, 4000);
    } catch (error: any) {
      const errorMessage = 
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "Error al verificar la cuenta";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 450,
          width: "100%",
          p: 4,
          borderRadius: 2,
        }}
      >
        <Stack spacing={3}>
          {/* Header */}
          <Stack alignItems="center" spacing={1}>
            <LockResetIcon sx={{ fontSize: 48, color: "primary.main" }} />
            <Typography variant="h5" fontWeight="bold" textAlign="center">
              Verificar Cuenta
            </Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Por favor, cambia tu contraseña temporal por una nueva contraseña segura.
            </Typography>
          </Stack>

          {/* Formulario */}
          <form onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
              {/* Contraseña Temporal */}
              <TextField
                label="Contraseña Temporal"
                type={showPasswords.temporal ? "text" : "password"}
                value={formData.temporalPassword}
                onChange={(e) =>
                  setFormData({ ...formData, temporalPassword: e.target.value })
                }
                required
                fullWidth
                placeholder="Ingresa la contraseña temporal"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowPasswords({
                            ...showPasswords,
                            temporal: !showPasswords.temporal,
                          })
                        }
                        edge="end"
                      >
                        {showPasswords.temporal ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* Nueva Contraseña */}
              <TextField
                label="Nueva Contraseña"
                type={showPasswords.new ? "text" : "password"}
                value={formData.newPassword}
                onChange={(e) =>
                  setFormData({ ...formData, newPassword: e.target.value })
                }
                required
                fullWidth
                placeholder="Mínimo 8 caracteres"
                helperText="Debe contener al menos 8 caracteres y un número"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowPasswords({
                            ...showPasswords,
                            new: !showPasswords.new,
                          })
                        }
                        edge="end"
                      >
                        {showPasswords.new ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* Confirmar Contraseña */}
              <TextField
                label="Confirmar Nueva Contraseña"
                type={showPasswords.confirm ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                required
                fullWidth
                placeholder="Repite la nueva contraseña"
                error={
                  formData.confirmPassword !== "" &&
                  formData.newPassword !== formData.confirmPassword
                }
                helperText={
                  formData.confirmPassword !== "" &&
                  formData.newPassword !== formData.confirmPassword
                    ? "Las contraseñas no coinciden"
                    : ""
                }
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowPasswords({
                            ...showPasswords,
                            confirm: !showPasswords.confirm,
                          })
                        }
                        edge="end"
                      >
                        {showPasswords.confirm ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* Botón Submit */}
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={loading}
                sx={{ mt: 1 }}
              >
                {loading ? "Verificando..." : "Verificar y Cambiar Contraseña"}
              </Button>
            </Stack>
          </form>
        </Stack>
      </Paper>
    </Box>
  );
}
