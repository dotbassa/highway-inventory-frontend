import { Autocomplete, TextField, CircularProgress } from "@mui/material";
import { Building2 } from "lucide-react";
import { useContracts } from "../../hooks";

interface ContractSelectorProps {
  value: string;
  onChange: (contractName: string) => void;
  disabled?: boolean;
}

export default function ContractSelector({
  value,
  onChange,
  disabled = false,
}: ContractSelectorProps) {
  const { loading, error, contracts } = useContracts();
  const contractsList = Array.isArray(contracts) ? contracts : [];

  return (
    <div className="reports-form-field">
      <label className="reports-form-label">
        <Building2 size={20} />
        Nombre del Contrato
      </label>
      <Autocomplete
        fullWidth
        options={contractsList}
        getOptionLabel={(option) => option.nombre}
        loading={loading}
        disabled={disabled || loading}
        value={contractsList.find((c) => c.nombre === value) || null}
        onChange={(_, newValue) => {
          onChange(newValue?.nombre || "");
        }}
        disableClearable={!!value} 
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder="Busca y selecciona un contrato"
            variant="outlined"
            size="medium"
            required
            error={!value && !loading}
            helperText={
              !value && !loading
                ? "Selecciona un contrato"
                : error
                ? error
                : ""
            }
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {loading && (
                    <CircularProgress color="primary" size={20} />
                  )}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
        noOptionsText={
          error
            ? "Error cargando contratos"
            : "No se encontraron contratos"
        }
        loadingText="Cargando contratos..."
        isOptionEqualToValue={(option, val) => option.id === val.id}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            backgroundColor: "#fff",
            transition: "all 0.2s ease",
            "&:hover": {
              backgroundColor: "#f8f9fa",
            },
            "&.Mui-focused": {
              backgroundColor: "#fff",
              boxShadow: "0 0 0 2px rgba(25, 118, 210, 0.08)",
            },
            "&.Mui-disabled": {
              backgroundColor: "#f5f5f5",
            },
          },
          "& .MuiAutocomplete-input": {
            paddingRight: "12px !important",
          },
          "& .MuiAutocomplete-endAdornment": {
            right: "6px !important",
            "& .MuiAutocomplete-popupIndicator": {
              padding: "4px",
              marginRight: "0",
            },
          },
          "& .MuiAutocomplete-listbox": {
            maxHeight: "300px",
            "& .MuiAutocomplete-option": {
              padding: "12px 16px",
              transition: "all 0.15s ease",
              "&:hover": {
                backgroundColor: "#f0f7ff",
              },
              "&[aria-selected='true']": {
                backgroundColor: "#e3f2fd",
                fontWeight: 500,
              },
            },
          },
        }}
      />
    </div>
  );
}
