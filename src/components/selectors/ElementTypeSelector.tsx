import { Autocomplete, TextField, CircularProgress } from "@mui/material";

interface ElementTypeSelectorProps {
  value: number | null;
  onChange: (elementTypeId: number | null) => void;
  elementTypes: Array<{ id: number; nombre: string }>;
  loading?: boolean;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
  label?: string;
  placeholder?: string;
}

export default function ElementTypeSelector({
  value,
  onChange,
  elementTypes,
  loading = false,
  error = null,
  disabled = false,
  required = false,
  label = "Tipo de Elemento",
  placeholder = "Busca y selecciona un tipo",
}: ElementTypeSelectorProps) {
  const elementTypesList = Array.isArray(elementTypes) ? elementTypes : [];
  const selectedElementType = elementTypesList.find((e) => e.id === value) || null;

  return (
    <Autocomplete
      fullWidth
      options={elementTypesList}
      getOptionLabel={(option) => option.nombre}
      loading={loading}
      disabled={disabled || loading}
      value={selectedElementType}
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
        error ? "Error cargando tipos de elementos" : "No se encontraron tipos"
      }
      loadingText="Cargando tipos..."
      isOptionEqualToValue={(option, val) => option.id === val.id}
    />
  );
}
