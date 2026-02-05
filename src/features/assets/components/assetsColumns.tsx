/**
 * assetsColumns - Definición de columnas para la tabla de assets
 */

import type { GridColDef } from "@mui/x-data-grid";
import { Box, IconButton, Tooltip } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
//import dayjs from "dayjs";
import type { Asset } from "../types";
import {
  UBICACION_CODIGO_LABELS,
  UBICACION_VIA_LABELS,
} from "./AssetDrawer/constants";

interface ColumnsConfig {
  onView: (asset: Asset) => void;
  onEdit: (asset: Asset) => void;
  onDelete: (asset: Asset) => void;
  canModify?: boolean;
}

export function getAssetsColumns({
  onView,
  onEdit,
  onDelete,
  canModify = true,
}: ColumnsConfig): GridColDef<Asset>[] {
  const columns: GridColDef<Asset>[] = [
    // Columna Ver siempre al inicio (para todos los usuarios)
    {
      field: "view",
      headerName: "Ver",
      width: 70,
      sortable: false,
      filterable: false,
      renderCell: (params: any) => (
        <Tooltip title="Ver detalle">
          <IconButton
            size="small"
            color="info"
            onClick={(e) => {
              e.stopPropagation();
              onView(params.row);
            }}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ),
    },
    { field: "id_interno", headerName: "ID Interno", width: 130 },
    {
      field: "tag_bim",
      headerName: "Tag BIM",
      width: 140,
      valueGetter: (_value, row) => row.tag_bim || "—",
    },
    {
      field: "kilometro",
      headerName: "KM",
      width: 90,
      valueGetter: (_value, row) => row.kilometro ?? "—",
    },
    {
      field: "contract_project",
      headerName: "Contrato",
      width: 150,
      valueGetter: (_value, row) => row.contract_project?.nombre || "—",
    },
    {
      field: "element_type",
      headerName: "Tipo",
      width: 180,
      valueGetter: (_value, row) => row.element_type?.nombre || "—",
    },
    /*     {
      field: "installer",
      headerName: "Instalador",
      width: 180,
      valueGetter: (_value, row) => row.installer?.nombre || row.instalador?.nombre || "—",
    }, */
    /*     {
      field: "fecha_instalacion",
      headerName: "Fecha Instalación",
      width: 100,
      valueGetter: (_value, row) =>
        row.fecha_instalacion
          ? dayjs(row.fecha_instalacion).format("DD/MM/YYYY")
          : "—",
    }, */
    {
      field: "macro_location",
      headerName: "Macrolocación",
      width: 100,
      valueGetter: (_value, row) => row.macro_location?.nombre || "—",
    },
    {
      field: "ubicacion_via",
      headerName: "Dirección Calzada",
      width: 130,
      valueGetter: (_value, row) =>
        UBICACION_VIA_LABELS[row.ubicacion_via] || "—",
    },
    {
      field: "ubicacion_codigo_barra",
      headerName: "Ubicación Código Barra",
      width: 150,
      valueGetter: (_value, row) =>
        UBICACION_CODIGO_LABELS[row.ubicacion_codigo_barra] || "—",
    },
    {
      field: "descripcion",
      headerName: "Descripción",
      flex: 1,
      minWidth: 250,
    },
  ];

  // Agregar columna de Acciones al final solo si es admin
  if (canModify) {
    columns.push({
      field: "actions",
      headerName: "Acciones",
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params: any) => (
        <Box sx={{ display: "flex", gap: 0.5 }}>
          <Tooltip title="Editar">
            <IconButton
              size="small"
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(params.row);
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              size="small"
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(params.row);
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    });
  }

  return columns;
}
