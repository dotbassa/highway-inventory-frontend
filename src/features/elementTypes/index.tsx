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
import { elementTypeService, type ElementType } from "../../services/elementType.service";

// Componentes
import {
    ElementTypeDrawer,
    DeleteConfirmDialog,
    getElementTypesColumns,
} from "./components";

export default function ElementTypesPage() {
    // Estado de la tabla
    const [rows, setRows] = useState<ElementType[]>([]);
    const [loading, setLoading] = useState(false);
    const [, setError] = useState<string | null>(null);
    const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
        page: 0,
        pageSize: 25,
    });
    const [sortModel, setSortModel] = useState<GridSortModel>([]);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selected, setSelected] = useState<ElementType | null>(null);
    const [drawerMode, setDrawerMode] = useState<"view" | "edit" | "create">(
        "view"
    );
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [elementTypeToDelete, setElementTypeToDelete] = useState<ElementType | null>(
        null
    );

    // Refs para control de requests
    const loadingRef = useRef(false);
    const abortControllerRef = useRef<AbortController | null>(null);

    // Estado para forzar recarga
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    // Abrir drawer con modo específico
    const openDrawer = (
        elementType: ElementType | null,
        mode: "view" | "edit" | "create" = "view"
    ) => {
        setSelected(elementType);
        setDrawerMode(mode);
        setDrawerOpen(true);
    };

    // Eliminar tipo de elemento - Abrir modal de confirmación
    const handleDelete = (elementType: ElementType) => {
        setElementTypeToDelete(elementType);
        setDeleteDialogOpen(true);
    };

    // Definición de columnas
    const columns = useMemo(
        () =>
            getElementTypesColumns({
                onView: (elementType) => openDrawer(elementType, "view"),
                onEdit: (elementType) => openDrawer(elementType, "edit"),
                onDelete: handleDelete,
            }),
        []
    );

    // Confirmar eliminación
    const confirmDelete = async () => {
        if (!elementTypeToDelete) return;

        try {
            await elementTypeService.delete(elementTypeToDelete.id);
            toast.success(
                `Tipo de elemento "${elementTypeToDelete.nombre}" eliminado correctamente`
            );

            // Cerrar el diálogo primero
            setDeleteDialogOpen(false);
            setElementTypeToDelete(null);

            // Recargar la lista desde el backend
            reloadElementTypes();
        } catch (error: any) {
            // Manejar error específico de activos asociados
            if (error.message.includes("tiene activos asociados") ||
                error.message.includes("has associated assets")) {
                toast.error("No se puede eliminar: este tipo tiene activos asociados");
            } else {
                toast.error(error.message || "Error al eliminar el tipo de elemento");
            }
        }
    };

    // Función para recargar tipos de elementos (usada por el drawer después de crear/editar)
    const reloadElementTypes = () => {
        // Forzar recarga incrementando el trigger
        setRefreshTrigger((prev) => prev + 1);
    };

    // Fetch de datos desde el backend - cargar todos los datos una sola vez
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

        const loadElementTypes = async () => {
            try {
                loadingRef.current = true;
                setLoading(true);
                setError(null);

                // Cargar TODOS los tipos de elementos de una sola vez
                const [data] = await Promise.all([
                    elementTypeService.list({
                        per_page: 1000, // Número grande para obtener todos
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
                    "No se pudieron cargar los tipos de elementos. Por favor, intenta nuevamente."
                );
                toast.error("Error al cargar los tipos de elementos");
                setRows([]);
            } finally {
                loadingRef.current = false;
                setLoading(false);
            }
        };

        loadElementTypes();
    }, [refreshTrigger]);

    return (
        <Box
            sx={{
                height: "calc(100vh - 64px)",
                display: "flex",
                flexDirection: "column",
                px: 3,
                py: 3,
            }}
        >
            {/* Tabla de tipos de elementos */}
            <Box sx={{ flexGrow: 1, width: "100%", position: "relative", minHeight: 0 }}>
                <Box 
                    sx={{ 
                        height: "100%", 
                        width: "100%",
                        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                        borderRadius: "8px",
                        overflow: "hidden",
                        backgroundColor: "#fff",
                    }}
                >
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
                        pageSizeOptions={[10, 25, 50, 100]}
                        density="compact"
                        onRowClick={(params) => openDrawer(params.row, "view")}
                        sx={{
                            border: "none",
                            "& .MuiDataGrid-main": {
                                border: "none",
                            },
                            "& .MuiDataGrid-columnHeaders": {
                                backgroundColor: "#fafafa",
                                borderBottom: "2px solid #e0e0e0",
                                fontWeight: 600,
                            },
                            "& .MuiDataGrid-row": {
                                borderBottom: "1px solid #f0f0f0",
                            },
                            "& .MuiDataGrid-row:hover": {
                                backgroundColor: "#f5f5f5",
                                cursor: "pointer",
                            },
                            "& .MuiDataGrid-cell": {
                                borderBottom: "none",
                            },
                        }}
                    />
                </Box>
            </Box>

            {/* Botón flotante (FAB) para crear */}
            <Tooltip title="Crear Nuevo Tipo de Elemento" placement="right">
                <Fab
                    color="primary"
                    aria-label="crear tipo de elemento"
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
            <ElementTypeDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                elementType={selected}
                mode={drawerMode}
                onSave={reloadElementTypes}
            />

            {/* Modal de confirmación para eliminar */}
            <DeleteConfirmDialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={confirmDelete}
                elementType={elementTypeToDelete}
            />
        </Box>
    );
}
