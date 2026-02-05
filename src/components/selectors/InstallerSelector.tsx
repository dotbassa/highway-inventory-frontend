import { Autocomplete, TextField, CircularProgress } from "@mui/material";

interface InstallerSelectorProps {
  value: number | null;
  onChange: (installerId: number | null) => void;
  installers: Array<{ id: number; nombre: string }>;
  loading?: boolean;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
  label?: string;
  placeholder?: string;
}

export default function InstallerSelector({
  value,
  onChange,
  installers,
  loading = false,
  error = null,
  disabled = false,
  required = false,
  label = "Instalador",
  placeholder = "Busca y selecciona un instalador",
}: InstallerSelectorProps) {
  const installersList = Array.isArray(installers) ? installers : [];
  const selectedInstaller = installersList.find((i) => i.id === value) || null;

  return (
    <Autocomplete
      fullWidth
      options={installersList}
      getOptionLabel={(option) => option.nombre}
      loading={loading}
      disabled={disabled || loading}
      value={selectedInstaller}
      onChange={(_, newValue) => {
        onChange(newValue?.id || null);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          size="small"
          required={required}
          error={required && !value && !loading}
          helperText={
            required && !value && !loading
              ? `Selecciona un ${label.toLowerCase()}`
              : error
              ? error
              : ""
          }
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading && <CircularProgress color="primary" size={20} />}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
      noOptionsText={
        error ? "Error cargando instaladores" : "No se encontraron instaladores"
      }
      loadingText="Cargando instaladores..."
      isOptionEqualToValue={(option, val) => option.id === val.id}
    />
  );
}
