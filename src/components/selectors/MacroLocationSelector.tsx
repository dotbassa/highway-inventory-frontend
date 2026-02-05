import { Autocomplete, TextField, CircularProgress } from "@mui/material";

interface MacroLocationSelectorProps {
  value: number | null;
  onChange: (macroLocationId: number | null) => void;
  macroLocations: Array<{ id: number; nombre: string }>;
  loading?: boolean;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
  label?: string;
  placeholder?: string;
}

export default function MacroLocationSelector({
  value,
  onChange,
  macroLocations,
  loading = false,
  error = null,
  disabled = false,
  required = false,
  label = "Macrolocalización",
  placeholder = "Busca y selecciona una ubicación",
}: MacroLocationSelectorProps) {
  const macroLocationsList = Array.isArray(macroLocations) ? macroLocations : [];
  const selectedMacroLocation = macroLocationsList.find((m) => m.id === value) || null;

  return (
    <Autocomplete
      fullWidth
      options={macroLocationsList}
      getOptionLabel={(option) => option.nombre}
      loading={loading}
      disabled={disabled || loading}
      value={selectedMacroLocation}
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
              ? `Selecciona una ${label.toLowerCase()}`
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
        error ? "Error cargando macrolocalizaciones" : "No se encontraron ubicaciones"
      }
      loadingText="Cargando ubicaciones..."
      isOptionEqualToValue={(option, val) => option.id === val.id}
    />
  );
}
