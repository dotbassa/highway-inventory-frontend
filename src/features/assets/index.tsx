import { useEffect, useMemo, useRef, useState } from "react";
import {
  DataGrid,
  type GridPaginationModel,
  type GridSortModel,
  GridRow,
} from "@mui/x-data-grid";
import { Box, Fab, styled, Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import toast from "react-hot-toast";

// Servicios
import { assetService } from "../../services/asset.service";
import { masterdataService } from "../../services/masterdata.service";
import { useAuthStore } from "../../stores/authStore";
import { canModify } from "../../utils/roles";

// Internos
import { useHorizontalScroll } from "./hooks";
import { defaultFilters } from "./constants";
import {
  AssetDrawer,
  AssetsToolbar,
  DeleteConfirmDialog,
  ErrorMessage,
  ScrollButtons,
  getAssetsColumns,
} from "./components";
import type { Asset, Filters } from "./types";

// Componente personalizado para filas con capitalize
const StyledDataGridRow = styled(GridRow)`
  &:nth-of-type(even) {
    background-color: ${({ theme }) => theme.palette.action.hover};
  }
`;

export default function AssetsPage() {
  // Usuario autenticado y permisos
  const user = useAuthStore((state) => state.user);
  const userCanModify = canModify(user);

  // Estado de la tabla
  const [rows, setRows] = useState<Asset[]>([]);
  const [rowCount, setRowCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 50,
  });
  const [sortModel, setSortModel] = useState<GridSortModel>([]);
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Estados para dropdowns de filtros
  const [contracts, setContracts] = useState<
    Array<{ id: number; nombre: string }>
  >([]);
  const [elementTypes, setElementTypes] = useState<
    Array<{ id: number; nombre: string }>
  >([]);
  const [installers, setInstallers] = useState<
    Array<{ id: number; nombre: string }>
  >([]);
  const [macroLocations, setMacroLocations] = useState<
    Array<{ id: number; nombre: string }>
  >([]);
  const [selected, setSelected] = useState<Asset | null>(null);
  const [drawerMode, setDrawerMode] = useState<"view" | "edit" | "create">(
    "view"
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [assetToDelete, setAssetToDelete] = useState<Asset | null>(null);

  // Hook para scroll horizontal
  const {
    setGridScrollRef,
    canScrollLeft,
    canScrollRight,
    handleScrollLeft,
    handleScrollRight,
  } = useHorizontalScroll();

  // Refs para control de requests
  const loadingRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Estado para forzar recarga
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Extraer valores primitivos de sortModel para evitar re-renders
  const sortField = sortModel[0]?.field;
  const page = paginationModel.page;
  const pageSize = paginationModel.pageSize;

  // Abrir drawer con modo específico
  const openDrawer = (
    asset: Asset | null,
    mode: "view" | "edit" | "create" = "view"
  ) => {
    setSelected(asset);
    setDrawerMode(mode);
    setDrawerOpen(true);
  };

  // Eliminar activo - Abrir modal de confirmación
  const handleDelete = (asset: Asset) => {
    setAssetToDelete(asset);
    setDeleteDialogOpen(true);
  };

  // Definición de columnas
  const columns = useMemo(
    () =>
      getAssetsColumns({
        onView: (asset) => openDrawer(asset, "view"),
        onEdit: (asset) => openDrawer(asset, "edit"),
        onDelete: handleDelete,
        canModify: userCanModify,
      }),
    [userCanModify]
  );

  // Confirmar eliminación
  const confirmDelete = async () => {
    if (!assetToDelete) return;

    try {
      await assetService.delete(assetToDelete.id);
      toast.success(
        `Activo "${assetToDelete.id_interno}" eliminado correctamente`
      );

      // Cerrar el diálogo primero
      setDeleteDialogOpen(false);
      setAssetToDelete(null);

      // Recargar la lista desde el backend
      reloadAssets();
    } catch (error: any) {
      toast.error(error.message || "Error al eliminar el activo");
    }
  };

  // Función para recargar assets (usada por el drawer después de crear/editar)
  const reloadAssets = () => {
    // Forzar recarga incrementando el trigger
    setRefreshTrigger((prev) => prev + 1);
  };

  // Handlers para filtros
  const handleSearch = () => {
    // Resetear a página 0 y forzar búsqueda
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleClearFilters = () => {
    setFilters(defaultFilters);
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
    setRefreshTrigger((prev) => prev + 1);
  };

  // Cargar datos para dropdowns usando una sola llamada
  useEffect(() => {
    const loadDropdownData = async () => {
      try {
        const masterData = await masterdataService.getAll();

        setContracts(masterData.contract_projects || []);
        setElementTypes(masterData.element_types || []);
        setInstallers(masterData.installers || []);
        setMacroLocations(masterData.macro_locations || []);
      } catch (error) {
        toast.error("Error al cargar datos maestros para filtros");
      }
    };

    loadDropdownData();
  }, []);

  // Fetch de datos desde el backend - optimizado para evitar múltiples llamadas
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

    const loadAssets = async () => {
      try {
        loadingRef.current = true;
        setLoading(true);
        setError(null);

        // Delay mínimo para evitar flashing
        const [data] = await Promise.all([
          assetService.list({
            pageSize,
            page,
            sortField,
            // Filtros
            q: filters.q,
            id_interno: filters.id_interno,
            tag_bim: filters.tag_bim,
            estado: filters.estado,
            contract_project_id: filters.contract_project_id,
            element_type_id: filters.element_type_id,
            installer_id: filters.installer_id,
            macro_location_id: filters.macro_location_id,
            fecha_instalacion_desde: filters.fecha_instalacion_desde,
            fecha_instalacion_hasta: filters.fecha_instalacion_hasta,
          }),
          new Promise((r) => setTimeout(r, 300)),
        ]);

        // NO verificar signal.aborted aquí porque ya tenemos los datos
        // El AbortController solo sirve para cancelar requests en vuelo,
        // pero si ya llegó la respuesta, debemos usarla

        setRows(data.items);
        setRowCount(data.total);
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
            "No se pudieron cargar los activos. Por favor, intenta nuevamente."
        );
        toast.error("Error al cargar los activos");
        setRows([]);
        setRowCount(0);
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };

    loadAssets();

    // Cleanup: cancelar request al desmontar
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [page, pageSize, sortField, refreshTrigger]); // No incluir 'filters' - solo buscar al presionar botón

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
      {/* Barra de filtros */}
      <AssetsToolbar
        filters={filters}
        setFilters={setFilters}
        masters={{
          contracts: contracts,
          elements: elementTypes,
          macros: macroLocations,
          installers: installers,
          loading: false,
          error: null,
        }}
        loading={loading}
        onSearch={handleSearch}
        onClear={handleClearFilters}
      />

      {/* Mensaje de error si no se pueden cargar los datos */}
      {error && !loading && (
        <Box sx={{ flexShrink: 0, mb: 2 }}>
          <ErrorMessage
            message={error}
            onRetry={() => window.location.reload()}
          />
        </Box>
      )}

      {/* Tabla de activos con controles de scroll horizontal */}
      <Box
        sx={{ flexGrow: 1, width: "100%", position: "relative", minHeight: 0 }}
      >
        {/* Botones de scroll horizontal */}
        <ScrollButtons
          canScrollLeft={canScrollLeft}
          canScrollRight={canScrollRight}
          onScrollLeft={handleScrollLeft}
          onScrollRight={handleScrollRight}
        />

        <Box
          ref={(el: HTMLDivElement | null) => {
            setGridScrollRef(el);
          }}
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
            rowCount={rowCount}
            loading={loading}
            paginationMode="server"
            sortingMode="client"
            filterMode="client"
            disableColumnFilter
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            sortModel={sortModel}
            onSortModelChange={setSortModel}
            pageSizeOptions={[25, 50, 100]}
            density="compact"
            slots={{
              toolbar: () => null, // Sin toolbar interno, usamos el externo
              row: StyledDataGridRow,
            }}
            slotProps={{
              filterPanel: {
                filterFormProps: {
                  filterColumns: () => columns.map((c) => String(c.field)),
                },
              },
            }}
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
                textTransform: "capitalize",
              },
            }}
          />
        </Box>
      </Box>

      {/* Botón flotante (FAB) para crear - Solo visible para admin */}
      {userCanModify && (
        <Tooltip title="Crear Nuevo Activo" placement="right">
          <Fab
            color="primary"
            aria-label="crear activo"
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
      )}

      {/* Modal de ver/editar/crear */}
      <AssetDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        asset={selected}
        mode={drawerMode}
        onSave={reloadAssets}
      />

      {/* Modal de confirmación para eliminar */}
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        asset={assetToDelete}
      />
    </Box>
  );
}
