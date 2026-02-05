import { Autocomplete, TextField, CircularProgress } from "@mui/material";

interface ContractSelectorProps {
  value: number | null;
  onChange: (contractId: number | null) => void;
  contracts: Array<{ id: number; nombre: string }>;
  loading?: boolean;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
  label?: string;
  placeholder?: string;
}

export default function ContractSelector({
  value,
  onChange,
  contracts,
  loading = false,
  error = null,
  disabled = false,
  required = false,
  label = "Contrato",
  placeholder = "Busca y selecciona un contrato",
}: ContractSelectorProps) {
  const contractsList = Array.isArray(contracts) ? contracts : [];
  const selectedContract = contractsList.find((c) => c.id === value) || null;

  return (
    <Autocomplete
      fullWidth
      options={contractsList}
      getOptionLabel={(option) => option.nombre}
      loading={loading}
      disabled={disabled || loading}
      value={selectedContract}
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
        error ? "Error cargando contratos" : "No se encontraron contratos"
      }
      loadingText="Cargando contratos..."
      isOptionEqualToValue={(option, val) => option.id === val.id}
    />
  );
}
