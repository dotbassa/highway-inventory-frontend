import {
  Box,
  Stack,
  TextField,
  Autocomplete,
  IconButton,
  Tooltip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import type { Filters, MasterItem } from "../types";

interface AssetsToolbarProps {
  filters: Filters;
  setFilters: (filters: Filters) => void;
  masters: {
    contracts: MasterItem[];
    elements: MasterItem[];
    macros: MasterItem[];
    installers: MasterItem[];
    loading: boolean;
    error: string | null;
  };
  loading: boolean;
  onSearch: () => void;
  onClear: () => void;
}

export function AssetsToolbar({
  filters,
  setFilters,
  masters,
  loading,
  onSearch,
  onClear,
}: AssetsToolbarProps) {
  
  const handleSearchClick = () => {
    onSearch();
  };

  return (
    <Box 
      sx={{ 
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e0e0e0",
        px: 0,
        py: 1.5,
      }}
    >
      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
        sx={{ 
          width: "100%",
          px: 2,
        }}
      >
        {/* ID Interno */}
        <TextField
          label="ID Interno"
          size="small"
          value={filters.id_interno}
          onChange={(e) => setFilters({ ...filters, id_interno: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
          placeholder="80003141"
          variant="outlined"
          sx={{ flex: "0 1 130px" }}
        />

        {/* Tag BIM */}
        <TextField
          label="Tag BIM"
          size="small"
          value={filters.tag_bim}
          onChange={(e) => setFilters({ ...filters, tag_bim: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
          placeholder="Tag"
          variant="outlined"
          sx={{ flex: "0 1 120px" }}
        />

        {/* Contrato */}
        <Autocomplete
          size="small"
          options={[{ id: 0, nombre: "Todos" }, ...masters.contracts]}
          getOptionLabel={(option) => option.nombre}
          value={
            filters.contract_project_id
              ? masters.contracts.find((c) => c.id === Number(filters.contract_project_id)) || null
              : { id: 0, nombre: "Todos" }
          }
          onChange={(_, newValue) => {
            setFilters({ 
              ...filters, 
              contract_project_id: newValue && newValue.id !== 0 ? String(newValue.id) : "" 
            });
          }}
          renderInput={(params) => (
            <TextField {...params} label="Contrato" placeholder="Buscar contrato" />
          )}
          isOptionEqualToValue={(option, val) => option.id === val.id}
          sx={{ flex: "1 1 0" }}
        />

        {/* Instalador */}
        <Autocomplete
          size="small"
          options={[{ id: 0, nombre: "Todos" }, ...masters.installers]}
          getOptionLabel={(option) => option.nombre}
          value={
            filters.installer_id
              ? masters.installers.find((i) => i.id === Number(filters.installer_id)) || null
              : { id: 0, nombre: "Todos" }
          }
          onChange={(_, newValue) => {
            setFilters({ 
              ...filters, 
              installer_id: newValue && newValue.id !== 0 ? String(newValue.id) : "" 
            });
          }}
          renderInput={(params) => (
            <TextField {...params} label="Instalador" placeholder="Buscar instalador" />
          )}
          isOptionEqualToValue={(option, val) => option.id === val.id}
          sx={{ flex: "1 1 0" }}
        />

        {/* Tipo de Elemento */}
        <Autocomplete
          size="small"
          options={[{ id: 0, nombre: "Todos" }, ...masters.elements]}
          getOptionLabel={(option) => option.nombre}
          value={
            filters.element_type_id
              ? masters.elements.find((e) => e.id === Number(filters.element_type_id)) || null
              : { id: 0, nombre: "Todos" }
          }
          onChange={(_, newValue) => {
            setFilters({ 
              ...filters, 
              element_type_id: newValue && newValue.id !== 0 ? String(newValue.id) : "" 
            });
          }}
          renderInput={(params) => (
            <TextField {...params} label="Tipo Elemento" placeholder="Buscar tipo" />
          )}
          isOptionEqualToValue={(option, val) => option.id === val.id}
          sx={{ flex: "1 1 0" }}
        />

        {/* Fecha Desde */}
        <TextField
          label="Desde"
          type="date"
          size="small"
          value={filters.fecha_instalacion_desde}
          onChange={(e) => setFilters({ ...filters, fecha_instalacion_desde: e.target.value })}
          InputLabelProps={{ shrink: true }}
          sx={{ flex: "0 1 150px" }}
        />

        {/* Fecha Hasta */}
        <TextField
          label="Hasta"
          type="date"
          size="small"
          value={filters.fecha_instalacion_hasta}
          onChange={(e) => setFilters({ ...filters, fecha_instalacion_hasta: e.target.value })}
          InputLabelProps={{ shrink: true }}
          sx={{ flex: "0 1 150px" }}
        />

        {/* Botón de búsqueda (lupa) */}
        <Tooltip title="Buscar">
          <IconButton
            color="primary"
            onClick={handleSearchClick}
            disabled={loading}
            sx={{
              flexShrink: 0,
              backgroundColor: "primary.main",
              color: "white",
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

        {/* Botón limpiar filtros (escoba) */}
        <Tooltip title="Limpiar filtros">
          <IconButton
            color="secondary"
            onClick={onClear}
            disabled={loading}
            sx={{
              flexShrink: 0,
              "&:disabled": {
                backgroundColor: "action.disabledBackground",
              },
            }}
          >
            <CleaningServicesIcon />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
}
