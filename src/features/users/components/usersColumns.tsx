/**
 * Columnas de la tabla de usuarios
 */

import type { GridColDef } from "@mui/x-data-grid";
import type { User } from "../types";
import { Chip, IconButton, Tooltip, Box } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

interface ColumnsProps {
  onView: (user: User) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export const getUsersColumns = ({ onView, onEdit, onDelete }: ColumnsProps): GridColDef<User>[] => [
  {
    field: "rut",
    headerName: "RUT",
    width: 130,
    sortable: true,
  },
  {
    field: "nombres",
    headerName: "Nombres",
    flex: 1,
    minWidth: 150,
    sortable: true,
  },
  {
    field: "apellidos",
    headerName: "Apellidos",
    flex: 1,
    minWidth: 150,
    sortable: true,
  },
  {
    field: "email",
    headerName: "Email",
    flex: 1,
    minWidth: 220,
    sortable: true,
  },
  {
    field: "rol",
    headerName: "Rol",
    width: 140,
    sortable: true,
    renderCell: (params) => (
      <Chip
        label={params.value === "admin" ? "Administrador" : "Regular"}
        color={params.value === "admin" ? "error" : "default"}
        size="small"
      />
    ),
  },
  {
    field: "activo",
    headerName: "Estado",
    width: 120,
    sortable: true,
    renderCell: (params) => (
      <Chip
        label={params.value ? "Activo" : "Inactivo"}
        color={params.value ? "success" : "default"}
        size="small"
      />
    ),
  },
  {
    field: "actions",
    headerName: "Acciones",
    width: 150,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <Box sx={{ display: "flex", gap: 0.5 }}>
        <Tooltip title="Ver">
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
  },
];
