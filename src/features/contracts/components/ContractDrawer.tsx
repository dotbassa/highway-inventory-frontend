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
import { contractService, type Contract } from "../../../services/contract.service";

interface ContractDrawerProps {
    open: boolean;
    onClose: () => void;
    contract: Contract | null;
    mode: "view" | "edit" | "create";
    onSave: () => void;
}

export function ContractDrawer({
    open,
    onClose,
    contract,
    mode,
    onSave,
}: ContractDrawerProps) {
    const [formData, setFormData] = useState<Partial<Contract>>({
        nombre: "",
        activo: true,
    });
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isViewMode = mode === "view";
    const isEditMode = mode === "edit";
    const isCreateMode = mode === "create";

    // Cargar datos del contrato cuando se abre en modo ver/editar
    useEffect(() => {
        if (open && contract && (isViewMode || isEditMode)) {
            setLoadingData(true);
            contractService
                .getById(contract.id)
                .then((data) => {
                    setFormData(data);
                    setError(null);
                })
                .catch((err) => {
                    setError(err.message);
                    toast.error("Error al cargar el contrato");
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
    }, [open, contract, isViewMode, isEditMode, isCreateMode]);

    const handleChange = (field: keyof Contract) => (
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
                await contractService.create(formData);
                toast.success("Contrato creado correctamente");
            } else if (isEditMode && contract) {
                // Solo enviar los campos que cambiaron
                const updateData: any = {};
                
                if (formData.nombre !== contract.nombre) {
                    updateData.nombre = formData.nombre;
                }
                
                if (formData.activo !== contract.activo) {
                    updateData.activo = formData.activo;
                }
                
                await contractService.update(contract.id, updateData);
                toast.success("Contrato actualizado correctamente");
            }

            onSave();
            onClose();
        } catch (err: any) {
            const errorMessage = err.message || "Error al guardar el contrato";

            // Detectar errores de duplicado
            if (errorMessage.includes("ya existe") ||
                errorMessage.includes("duplicate") ||
                errorMessage.includes("already exists") ||
                errorMessage.includes("nombre ya está en uso")) {
                setError("Ya existe un contrato con este nombre");
                toast.error("Ya existe un contrato con este nombre");
            } else {
                setError(errorMessage);
                toast.error(errorMessage);
            }
        } finally {
            setLoading(false);
        }
    }; const drawerTitle = isCreateMode
        ? "Nuevo Contrato"
        : isEditMode
            ? "Editar Contrato"
            : "Detalles del Contrato";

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
                            label="Nombre del Contrato"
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
