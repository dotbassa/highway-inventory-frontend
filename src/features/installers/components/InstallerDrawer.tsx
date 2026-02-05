import { useState, useEffect } from "react";
import {
    Drawer,
    Box,
    Typography,
    TextField,
    Button,
    Divider,
    Alert,
    CircularProgress,
    FormControlLabel,
    Switch,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import toast from "react-hot-toast";
import { installerService, type Installer } from "../../../services/installer.service";

interface InstallerDrawerProps {
    open: boolean;
    onClose: () => void;
    installer: Installer | null;
    mode: "view" | "edit" | "create";
    onSave: () => void;
}

export function InstallerDrawer({
    open,
    onClose,
    installer,
    mode,
    onSave,
}: InstallerDrawerProps) {
    const [formData, setFormData] = useState<Partial<Installer>>({
        rut: "",
        nombre: "",
        activo: true,
    });
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isViewMode = mode === "view";
    const isEditMode = mode === "edit";
    const isCreateMode = mode === "create";

    // Cargar datos del instalador cuando se abre en modo ver/editar
    useEffect(() => {
        if (open && installer && (isViewMode || isEditMode)) {
            setLoadingData(true);
            installerService
                .getById(installer.id)
                .then((data) => {
                    setFormData(data);
                    setError(null);
                })
                .catch((err) => {
                    setError(err.message);
                    toast.error("Error al cargar el instalador");
                })
                .finally(() => {
                    setLoadingData(false);
                });
        } else if (open && isCreateMode) {
            setFormData({
                rut: "",
                nombre: "",
                activo: true,
            });
            setError(null);
        }
    }, [open, installer, isViewMode, isEditMode, isCreateMode]);

    const handleChange = (field: keyof Installer) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        if (field === "activo") {
            setFormData((prev) => ({ ...prev, [field]: e.target.checked }));
        } else {
            setFormData((prev) => ({ ...prev, [field]: e.target.value }));
        }
    };

    const handleSubmit = async () => {
        if (!formData.rut?.trim()) {
            toast.error("El RUT es obligatorio");
            return;
        }
        if (!formData.nombre?.trim()) {
            toast.error("El nombre es obligatorio");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            if (isCreateMode) {
                await installerService.create({
                    rut: formData.rut,
                    nombre: formData.nombre,
                    activo: formData.activo ?? true,
                });
                toast.success("Instalador creado correctamente");
            } else if (isEditMode && installer) {
                // En modo edición, solo enviar campos editables (nombre y activo)
                await installerService.update(installer.id, {
                    nombre: formData.nombre,
                    activo: formData.activo,
                });
                toast.success("Instalador actualizado correctamente");
            }

            onSave();
            onClose();
        } catch (err: any) {
            const errorMessage = err.message || "Error al guardar el instalador";

            // Detectar errores de duplicado (RUT único)
            if (
                errorMessage.includes("ya existe") ||
                errorMessage.includes("duplicate") ||
                errorMessage.includes("already exists") ||
                errorMessage.includes("unique")
            ) {
                setError("Ya existe un instalador con este RUT");
                toast.error("Ya existe un instalador con este RUT");
            } else {
                setError(errorMessage);
                toast.error(errorMessage);
            }
        } finally {
            setLoading(false);
        }
    };

    const drawerTitle = isCreateMode
        ? "Nuevo Instalador"
        : isEditMode
            ? "Editar Instalador"
            : "Detalles del Instalador";

    return (
        <Drawer anchor="right" open={open} onClose={onClose}>
            <Box sx={{ width: 500, p: 3 }}>
                {/* Header */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 3,
                    }}
                >
                    <Typography variant="h5" component="h2">
                        {drawerTitle}
                    </Typography>
                    <Button
                        onClick={onClose}
                        startIcon={<CloseIcon />}
                        color="inherit"
                        disabled={loading}
                    >
                        Cerrar
                    </Button>
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Loading state */}
                {loadingData && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                        <CircularProgress />
                    </Box>
                )}

                {/* Error message */}
                {error && !loadingData && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error}
                    </Alert>
                )}

                {/* Form */}
                {!loadingData && (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        <TextField
                            label="RUT"
                            value={formData.rut || ""}
                            onChange={handleChange("rut")}
                            disabled={isViewMode || loading || isEditMode} // RUT no editable en modo editar
                            required
                            fullWidth
                            helperText={
                                isCreateMode
                                    ? "Formato: 12345678-9"
                                    : isEditMode
                                        ? "El RUT no se puede modificar"
                                        : ""
                            }
                        />

                        <TextField
                            label="Nombre"
                            value={formData.nombre || ""}
                            onChange={handleChange("nombre")}
                            disabled={isViewMode || loading}
                            required
                            fullWidth
                        />

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={formData.activo ?? true}
                                    onChange={handleChange("activo")}
                                    disabled={isViewMode || loading}
                                />
                            }
                            label={formData.activo ? "Activo" : "Inactivo"}
                        />

                        {/* Action buttons */}
                        {!isViewMode && (
                            <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    fullWidth
                                >
                                    {loading ? <CircularProgress size={24} /> : "Guardar"}
                                </Button>
                                <Button
                                    variant="outlined"
                                    onClick={onClose}
                                    disabled={loading}
                                    fullWidth
                                >
                                    Cancelar
                                </Button>
                            </Box>
                        )}
                    </Box>
                )}
            </Box>
        </Drawer>
    );
}
