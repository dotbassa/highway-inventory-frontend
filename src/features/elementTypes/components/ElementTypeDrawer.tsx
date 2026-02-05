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
import { elementTypeService, type ElementType } from "../../../services/elementType.service";

interface ElementTypeDrawerProps {
    open: boolean;
    onClose: () => void;
    elementType: ElementType | null;
    mode: "view" | "edit" | "create";
    onSave: () => void;
}

export function ElementTypeDrawer({
    open,
    onClose,
    elementType,
    mode,
    onSave,
}: ElementTypeDrawerProps) {
    const [formData, setFormData] = useState<Partial<ElementType>>({
        nombre: "",
        activo: true,
    });
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isViewMode = mode === "view";
    const isEditMode = mode === "edit";
    const isCreateMode = mode === "create";

    // Cargar datos del tipo de elemento cuando se abre en modo ver/editar
    useEffect(() => {
        if (open && elementType && (isViewMode || isEditMode)) {
            setLoadingData(true);
            elementTypeService
                .getById(elementType.id)
                .then((data) => {
                    setFormData(data);
                    setError(null);
                })
                .catch((err) => {
                    setError(err.message);
                    toast.error("Error al cargar el tipo de elemento");
                })
                .finally(() => {
                    setLoadingData(false);
                });
        } else if (open && isCreateMode) {
            setFormData({
                nombre: "",
                activo: true,
            });
            setError(null);
        }
    }, [open, elementType, isViewMode, isEditMode, isCreateMode]);

    const handleChange = (field: keyof ElementType) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    const handleSubmit = async () => {
        if (!formData.nombre?.trim()) {
            toast.error("El nombre es obligatorio");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            if (isCreateMode) {
                await elementTypeService.create(formData);
                toast.success("Tipo de elemento creado correctamente");
            } else if (isEditMode && elementType) {
                // Solo enviar los campos que cambiaron
                const updateData: any = {};
                
                if (formData.nombre !== elementType.nombre) {
                    updateData.nombre = formData.nombre;
                }
                
                if (formData.activo !== elementType.activo) {
                    updateData.activo = formData.activo;
                }
                
                await elementTypeService.update(elementType.id, updateData);
                toast.success("Tipo de elemento actualizado correctamente");
            }

            onSave();
            onClose();
        } catch (err: any) {
            const errorMessage = err.message || "Error al guardar el tipo de elemento";

            // Detectar errores de duplicado
            if (
                errorMessage.includes("ya existe") ||
                errorMessage.includes("duplicate") ||
                errorMessage.includes("already exists") ||
                errorMessage.includes("unique")
            ) {
                setError("Ya existe un tipo de elemento con este nombre");
                toast.error("Ya existe un tipo de elemento con este nombre");
            } else {
                setError(errorMessage);
                toast.error(errorMessage);
            }
        } finally {
            setLoading(false);
        }
    };

    const drawerTitle = isCreateMode
        ? "Nuevo Tipo de Elemento"
        : isEditMode
            ? "Editar Tipo de Elemento"
            : "Detalles del Tipo de Elemento";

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
                            label="Nombre del Tipo de Elemento"
                            value={formData.nombre || ""}
                            onChange={handleChange("nombre")}
                            disabled={isViewMode || loading}
                            required
                            fullWidth
                            helperText={
                                isCreateMode || isEditMode
                                    ? "El nombre debe ser único"
                                    : ""
                            }
                        />

                        {/* Estado activo */}
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={formData.activo ?? true}
                                    onChange={(e) => setFormData({ ...formData, activo: e.target.checked })}
                                    disabled={isViewMode || loading}
                                    color="success"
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
