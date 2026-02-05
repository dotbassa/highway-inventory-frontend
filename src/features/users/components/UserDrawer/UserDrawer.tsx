/**
 * UserDrawer - Formulario de creación/edición de usuarios
 */

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Typography,
  IconButton,
  Button,
  CircularProgress,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import PersonIcon from "@mui/icons-material/Person";
import LockResetIcon from "@mui/icons-material/LockReset";
import type { UserDrawerProps } from "./types";
import { useUserDrawer } from "./useUserDrawer";
import { ROL_LABELS } from "./constants";

export function UserDrawer({
  open,
  onClose,
  user,
  mode = "view",
  onSave,
}: UserDrawerProps) {
  const {
    isViewMode,
    isEditMode,
    isCreateMode,
    formData,
    setFormData,
    saving,
    handleSubmit,
    handleResetPassword,
  } = useUserDrawer({ user, mode, onSave, onClose });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 2 } }}
    >
      <DialogTitle>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            {isViewMode && <PersonIcon color="info" />}
            {isEditMode && <SaveIcon color="primary" />}
            {isCreateMode && <AddIcon color="success" />}
            <Typography variant="h6">
              {isViewMode && `Usuario: ${user?.nombres} ${user?.apellidos}`}
              {isEditMode && `Editar: ${user?.nombres} ${user?.apellidos}`}
              {isCreateMode && "Crear Nuevo Usuario"}
            </Typography>
          </Stack>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3} sx={{ py: 2 }}>
          {/* Información Personal */}
          <Box>
            <Typography variant="subtitle2" color="primary" gutterBottom>
              Información Personal
            </Typography>
            <Stack spacing={2}>
              <TextField
                label="RUT"
                value={formData.rut}
                onChange={(e) =>
                  setFormData({ ...formData, rut: e.target.value })
                }
                fullWidth
                size="small"
                required
                disabled={isEditMode || isViewMode}
                InputProps={{ readOnly: isViewMode }}
                helperText={
                  isEditMode ? "No se puede modificar" : "Formato: 12345678-9"
                }
                placeholder="12345678-9"
              />
              <TextField
                label="Nombres"
                value={formData.nombres}
                onChange={(e) =>
                  setFormData({ ...formData, nombres: e.target.value })
                }
                fullWidth
                size="small"
                required
                InputProps={{ readOnly: isViewMode }}
              />
              <TextField
                label="Apellidos"
                value={formData.apellidos}
                onChange={(e) =>
                  setFormData({ ...formData, apellidos: e.target.value })
                }
                fullWidth
                size="small"
                required
                InputProps={{ readOnly: isViewMode }}
              />
              <TextField
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                fullWidth
                size="small"
                required
                InputProps={{ readOnly: isViewMode }}
                placeholder="usuario@example.com"
              />
            </Stack>
          </Box>

          {/* Seguridad y Acceso */}
          <Box>
            <Typography variant="subtitle2" color="primary" gutterBottom>
              Seguridad y Acceso
            </Typography>
            <Stack spacing={2}>
              {isCreateMode && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontStyle: "italic" }}
                >
                  Se generará una contraseña temporal que será enviada al correo
                  del usuario.
                </Typography>
              )}

              {/* Rol - Solo visible en view y edit, no en create */}
              {!isCreateMode && (
                <>
                  {isViewMode ? (
                    <TextField
                      label="Rol"
                      value={ROL_LABELS[formData.rol]}
                      fullWidth
                      size="small"
                      disabled
                      InputProps={{ readOnly: true }}
                    />
                  ) : (
                    <FormControl size="small" fullWidth>
                      <InputLabel>Rol *</InputLabel>
                      <Select
                        label="Rol *"
                        value={formData.rol}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            rol: e.target.value as any,
                          })
                        }
                      >
                        {Object.entries(ROL_LABELS).map(([value, label]) => (
                          <MenuItem key={value} value={value}>
                            {label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                </>
              )}

              {!isCreateMode && (
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.activo}
                      onChange={(e) =>
                        setFormData({ ...formData, activo: e.target.checked })
                      }
                      disabled={isViewMode}
                    />
                  }
                  label="Usuario activo"
                />
              )}

              {/* Botón restaurar contraseña - Solo en modo editar */}
              {isEditMode && (
                <Box sx={{ mt: 1 }}>
                  <Button
                    variant="outlined"
                    color="warning"
                    fullWidth
                    startIcon={<LockResetIcon />}
                    onClick={handleResetPassword}
                    disabled={saving}
                    sx={{
                      borderStyle: "dashed",
                      "&:hover": {
                        borderStyle: "dashed",
                      },
                    }}
                  >
                    Restaurar Contraseña
                  </Button>
                </Box>
              )}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button variant="outlined" onClick={onClose} disabled={saving}>
          {isViewMode ? "Cerrar" : "Cancelar"}
        </Button>
        {!isViewMode && (
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={saving}
            startIcon={
              saving ? (
                <CircularProgress size={16} />
              ) : isEditMode ? (
                <SaveIcon />
              ) : (
                <AddIcon />
              )
            }
          >
            {saving
              ? "Guardando..."
              : isEditMode
              ? "Guardar cambios"
              : "Crear usuario"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
