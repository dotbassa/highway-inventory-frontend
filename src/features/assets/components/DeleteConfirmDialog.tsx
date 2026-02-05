/**
 * DeleteConfirmDialog - Modal de confirmación para eliminar activos
 */

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Stack,
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import type { Asset } from "../types";

interface DeleteConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  asset: Asset | null;
}

export function DeleteConfirmDialog({
  open,
  onClose,
  onConfirm,
  asset,
}: DeleteConfirmDialogProps) {
  if (!asset) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <DialogTitle>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              backgroundColor: "error.light",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <WarningAmberIcon sx={{ color: "error.main", fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Confirmar Eliminación
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Esta acción no se puede deshacer
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          ¿Estás seguro de que deseas eliminar este activo?
        </Typography>
        <Box
          sx={{
            p: 2,
            backgroundColor: "grey.50",
            borderRadius: 1,
            border: "1px solid",
            borderColor: "grey.200",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            <strong>ID Interno:</strong> {asset.id_interno}
          </Typography>
          {asset.descripcion && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              <strong>Descripción:</strong> {asset.descripcion}
            </Typography>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button variant="outlined" onClick={onClose} sx={{ minWidth: 100 }}>
          Cancelar
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          sx={{ minWidth: 100 }}
        >
          Eliminar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
