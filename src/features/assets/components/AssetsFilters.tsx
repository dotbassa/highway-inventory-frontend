/**
 * AssetsFilters - Barra de filtros para la tabla de activos
 * Incluye: búsqueda general, filtros exactos, dropdowns y rangos de fecha
 */

import { Box, TextField, Button, MenuItem, IconButton, Tooltip } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import type { Filters } from "../types";

interface AssetsFiltersProps {
  filters: Filters;
  onFilterChange: (field: keyof Filters, value: string) => void;
  onSearch: () => void;
  onClear: () => void;
  disabled?: boolean;
  contracts: Array<{ id: number; nombre: string }>;
  elementTypes: Array<{ id: number; nombre: string }>;
  installers: Array<{ id: number; nombre: string }>;
  macroLocations: Array<{ id: number; nombre: string }>;
}

export function AssetsFilters({
  filters,
  onFilterChange,
  onSearch,
  onClear,
  disabled = false,
  contracts,
  elementTypes,
  installers,
  macroLocations,
}: AssetsFiltersProps) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.5,
        alignItems: "center",
        flexWrap: "wrap",
        p: 2,
        backgroundColor: "#fff",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        mb: 2,
      }}
    >
      {/* Búsqueda general */}
      <TextField
        size="small"
        placeholder="Buscar..."
        value={filters.q}
        onChange={(e) => onFilterChange("q", e.target.value)}
        disabled={disabled}
        sx={{ minWidth: 180 }}
      />

      {/* ID Interno */}
      <TextField
        size="small"
        placeholder="ID Interno"
        value={filters.id_interno}
        onChange={(e) => onFilterChange("id_interno", e.target.value)}
        disabled={disabled}
        sx={{ width: 120 }}
      />

      {/* Tag BIM */}
      <TextField
        size="small"
        placeholder="Tag BIM"
        value={filters.tag_bim}
        onChange={(e) => onFilterChange("tag_bim", e.target.value)}
        disabled={disabled}
        sx={{ width: 120 }}
      />

      {/* Estado */}
      <TextField
        select
        size="small"
        label="Estado"
        value={filters.estado}
        onChange={(e) => onFilterChange("estado", e.target.value)}
        disabled={disabled}
        sx={{ width: 130 }}
      >
        <MenuItem value="">Todos</MenuItem>
        <MenuItem value="nuevo">Nuevo</MenuItem>
        <MenuItem value="existente">Existente</MenuItem>
        <MenuItem value="retirado">Retirado</MenuItem>
      </TextField>

      {/* Contrato */}
      <TextField
        select
        size="small"
        label="Contrato"
        value={filters.contract_project_id}
        onChange={(e) => onFilterChange("contract_project_id", e.target.value)}
        disabled={disabled}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">Todos</MenuItem>
        {contracts.map((contract) => (
          <MenuItem key={contract.id} value={contract.id.toString()}>
            {contract.nombre}
          </MenuItem>
        ))}
      </TextField>

      {/* Tipo de Elemento */}
      <TextField
        select
        size="small"
        label="Tipo de Elemento"
        value={filters.element_type_id}
        onChange={(e) => onFilterChange("element_type_id", e.target.value)}
        disabled={disabled}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">Todos</MenuItem>
        {elementTypes.map((type) => (
          <MenuItem key={type.id} value={type.id.toString()}>
            {type.nombre}
          </MenuItem>
        ))}
      </TextField>

      {/* Instalador */}
      <TextField
        select
        size="small"
        label="Instalador"
        value={filters.installer_id}
        onChange={(e) => onFilterChange("installer_id", e.target.value)}
        disabled={disabled}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">Todos</MenuItem>
        {installers.map((installer) => (
          <MenuItem key={installer.id} value={installer.id.toString()}>
            {installer.nombre}
          </MenuItem>
        ))}
      </TextField>

      {/* Macro Location */}
      <TextField
        select
        size="small"
        label="Macro Ubicación"
        value={filters.macro_location_id}
        onChange={(e) => onFilterChange("macro_location_id", e.target.value)}
        disabled={disabled}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">Todos</MenuItem>
        {macroLocations.map((location) => (
          <MenuItem key={location.id} value={location.id.toString()}>
            {location.nombre}
          </MenuItem>
        ))}
      </TextField>

      {/* Fecha Desde */}
      <TextField
        type="date"
        size="small"
        label="Fecha Desde"
        value={filters.fecha_instalacion_desde}
        onChange={(e) => onFilterChange("fecha_instalacion_desde", e.target.value)}
        disabled={disabled}
        InputLabelProps={{ shrink: true }}
        sx={{ width: 150 }}
      />

      {/* Fecha Hasta */}
      <TextField
        type="date"
        size="small"
        label="Fecha Hasta"
        value={filters.fecha_instalacion_hasta}
        onChange={(e) => onFilterChange("fecha_instalacion_hasta", e.target.value)}
        disabled={disabled}
        InputLabelProps={{ shrink: true }}
        sx={{ width: 150 }}
      />

      {/* Botón Buscar */}
      <Tooltip title="Buscar">
        <IconButton
          color="primary"
          onClick={onSearch}
          disabled={disabled}
          sx={{
            backgroundColor: "primary.main",
            color: "#fff",
            "&:hover": {
              backgroundColor: "primary.dark",
            },
            "&:disabled": {
              backgroundColor: "action.disabledBackground",
            },
          }}
        >
          <SearchIcon />
        </IconButton>
      </Tooltip>

      {/* Botón Limpiar */}
      <Tooltip title="Limpiar filtros">
        <Button
          variant="outlined"
          startIcon={<ClearIcon />}
          onClick={onClear}
          disabled={disabled}
          size="small"
          sx={{ minWidth: 100 }}
        >
          Limpiar
        </Button>
      </Tooltip>
    </Box>
  );
}
