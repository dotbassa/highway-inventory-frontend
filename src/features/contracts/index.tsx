import { useEffect, useMemo, useRef, useState } from "react";
import {
    DataGrid,
    type GridPaginationModel,
    type GridSortModel,
} from "@mui/x-data-grid";
import { Box, Fab, Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import toast from "react-hot-toast";

// Servicios
import { contractService, type Contract } from "../../services/contract.service";

// Componentes
import {
    ContractDrawer,
    DeleteConfirmDialog,
    getContractsColumns,
} from "./components";

export default function ContractsPage() {
    // Estado de la tabla
    const [rows, setRows] = useState<Contract[]>([]);
    const [loading, setLoading] = useState(false);
    const [, setError] = useState<string | null>(null);
    const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
        page: 0,
        pageSize: 25,
    });
    const [sortModel, setSortModel] = useState<GridSortModel>([]);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selected, setSelected] = useState<Contract | null>(null);
    const [drawerMode, setDrawerMode] = useState<"view" | "edit" | "create">(
        "view"
    );
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [contractToDelete, setContractToDelete] = useState<Contract | null>(
        null
    );

    // Refs para control de requests
    const loadingRef = useRef(false);
    const abortControllerRef = useRef<AbortController | null>(null);

    // Estado para forzar recarga
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    // Abrir drawer con modo específico
    const openDrawer = (
        contract: Contract | null,
        mode: "view" | "edit" | "create" = "view"
    ) => {
        setSelected(contract);
        setDrawerMode(mode);
        setDrawerOpen(true);
    };

    // Eliminar contrato - Abrir modal de confirmación
    const handleDelete = (contract: Contract) => {
        setContractToDelete(contract);
        setDeleteDialogOpen(true);
    };

    // Definición de columnas
    const columns = useMemo(
        () =>
            getContractsColumns({
                onView: (contract) => openDrawer(contract, "view"),
                onEdit: (contract) => openDrawer(contract, "edit"),
                onDelete: handleDelete,
            }),
        []
    );

    // Confirmar eliminación
    const confirmDelete = async () => {
        if (!contractToDelete) return;

        try {
            await contractService.delete(contractToDelete.id);
            toast.success(
                `Contrato "${contractToDelete.nombre}" eliminado correctamente`
            );

            // Cerrar el diálogo primero
            setDeleteDialogOpen(false);
            setContractToDelete(null);

            // Recargar la lista desde el backend
            reloadContracts();
        } catch (error: any) {
            toast.error(error.message || "Error al eliminar el contrato");
        }
    };

    // Función para recargar contratos (usada por el drawer después de crear/editar)
    const reloadContracts = () => {
        // Forzar recarga incrementando el trigger
        setRefreshTrigger((prev) => prev + 1);
    };

    // Fetch de datos desde el backend
    useEffect(() => {
        // Prevenir múltiples llamadas simultáneas
        if (loadingRef.current) {
            return;
        }

        // Cancelar request anterior si existe
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        // Crear nuevo AbortController
        const controller = new AbortController();
        abortControllerRef.current = controller;

        const loadContracts = async () => {
            try {
                loadingRef.current = true;
                setLoading(true);
                setError(null);

                // Cargar TODOS los contratos de una sola vez
                const [data] = await Promise.all([
                    contractService.list({
                        pageSize: 1000, // Número grande para obtener todos
                        page: 0,
                    }),
                    new Promise((r) => setTimeout(r, 200)),
                ]);

                // Verificar si la request fue cancelada
                if (controller.signal.aborted) {
                    return;
                }

                setRows(data.items);
                setError(null);
            } catch (err: any) {
                // Ignorar errores de cancelación (son normales)
                if (
                    err.name === "AbortError" ||
                    err.name === "CanceledError" ||
                    err.code === "ERR_CANCELED"
                ) {
                    return;
                }

                setError(
                    err.message ||
                    "No se pudieron cargar los contratos. Por favor, intenta nuevamente."
                );
                toast.error("Error al cargar los contratos");
                setRows([]);
            } finally {
                loadingRef.current = false;
                setLoading(false);
            }
        };

        loadContracts();
    }, [refreshTrigger]);

    return (
        <Box
            sx={{
                height: "calc(100vh - 64px)",
                display: "flex",
                flexDirection: "column",
                px: 2,
                py: 2,
            }}
        >
            {/* Tabla de contratos */}
            <Box sx={{ flexGrow: 1, width: "100%", position: "relative", minHeight: 0 }}>
                <Box sx={{ height: "100%", width: "100%" }}>
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        getRowId={(r) => r.id}
                        loading={loading}
                        paginationMode="client"
                        sortingMode="client"
                        filterMode="client"
                        disableColumnFilter
                        paginationModel={paginationModel}
                        onPaginationModelChange={setPaginationModel}
                        sortModel={sortModel}
                        onSortModelChange={setSortModel}
                        pageSizeOptions={[25, 50, 100]}
                        density="compact"
                        onRowClick={(params) => openDrawer(params.row, "view")}
                        sx={{
                            border: "none",
                            "& .MuiDataGrid-main": {
                                border: "none",
                            },
                            "& .MuiDataGrid-columnHeaders": {
                                backgroundColor: "#f5f5f5",
                                borderBottom: "2px solid #e0e0e0",
                            },
                            "& .MuiDataGrid-row:hover": {
                                backgroundColor: "#f5f5f5",
                                cursor: "pointer",
                            },
                        }}
                    />
                </Box>
            </Box>

            {/* Botón flotante (FAB) para crear */}
            <Tooltip title="Crear Nuevo Contrato" placement="right">
                <Fab
                    color="primary"
                    aria-label="crear contrato"
                    onClick={() => openDrawer(null, "create")}
                    sx={{
                        position: "fixed",
                        bottom: 24,
                        left: 24,
                        zIndex: 1000,
                        boxShadow: "0 6px 16px rgba(0, 0, 0, 0.3)",
                        "&:hover": {
                            transform: "scale(1.1)",
                            transition: "transform 0.2s",
                        },
                    }}
                >
                    <AddIcon />
                </Fab>
            </Tooltip>

            {/* Modal de ver/editar/crear */}
            <ContractDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                contract={selected}
                mode={drawerMode}
                onSave={reloadContracts}
            />

            {/* Modal de confirmación para eliminar */}
            <DeleteConfirmDialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={confirmDelete}
                contract={contractToDelete}
            />
        </Box>
    );
}
