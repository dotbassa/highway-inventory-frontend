import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
} from "@mui/material";
import type { Installer } from "../types";

interface DeleteConfirmDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    installer: Installer | null;
}

export function DeleteConfirmDialog({
    open,
    onClose,
    onConfirm,
    installer,
}: DeleteConfirmDialogProps) {
    if (!installer) return null;

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Confirmar Eliminación</DialogTitle>
            <DialogContent>
                <Typography>
                    ¿Estás seguro de que deseas eliminar el instalador <strong>"{installer.nombre}"</strong> (RUT: {installer.rut})?
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Esta acción no se puede deshacer.
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="inherit">
                    Cancelar
                </Button>
                <Button onClick={onConfirm} color="error" variant="contained">
                    Eliminar
                </Button>
            </DialogActions>
        </Dialog>
    );
}
