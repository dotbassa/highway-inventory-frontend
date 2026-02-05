import type { GridColDef } from "@mui/x-data-grid";
import { IconButton, Tooltip, Box, Chip } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { ElementType } from "../../../services/elementType.service";

interface ColumnsProps {
    onView: (elementType: ElementType) => void;
    onEdit: (elementType: ElementType) => void;
    onDelete: (elementType: ElementType) => void;
}

export const getElementTypesColumns = ({
    onView,
    onEdit,
    onDelete,
}: ColumnsProps): GridColDef[] => [
        {
            field: "nombre",
            headerName: "Nombre del Tipo de Elemento",
            flex: 1,
            minWidth: 300,
        },
        {
            field: "activo",
            headerName: "Estado",
            width: 120,
            renderCell: (params) => (
                <Chip
                    label={params.value ? "Activo" : "Inactivo"}
                    color={params.value ? "success" : "default"}
                    size="small"
                />
            ),
        },
        {
            field: "updated_at",
            headerName: "Última Actualización",
            width: 180,
            type: "dateTime",
            valueGetter: (value) => value && new Date(value),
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
