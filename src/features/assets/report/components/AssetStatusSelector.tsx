import { Autocomplete, TextField } from "@mui/material";
import { ShieldCheck } from "lucide-react";

interface AssetStatusSelectorProps {
  value: string;
  onChange: (status: string) => void;
  disabled?: boolean;
}

const assetStatusOptions = [
  { value: "nuevo", label: "Nuevo" },
  { value: "existente", label: "Existente" },
  { value: "retirado", label: "Retirado" },
];

export default function AssetStatusSelector({
  value,
  onChange,
  disabled = false,
}: AssetStatusSelectorProps) {
  return (
    <div className="reports-form-field">
      <label className="reports-form-label">
        <ShieldCheck size={20} />
        Estado del Activo (Opcional)
      </label>
      <Autocomplete
        fullWidth
        options={assetStatusOptions}
        getOptionLabel={(option) => option.label}
        disabled={disabled}
        value={assetStatusOptions.find((s) => s.value === value) || null}
        onChange={(_, newValue) => {
          onChange(newValue?.value || "");
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder="Selecciona un estado"
            variant="outlined"
            size="medium"
            helperText="Deja vacío para incluir todos los estados"
          />
        )}
        noOptionsText="No se encontraron estados"
        isOptionEqualToValue={(option, val) => option.value === val.value}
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
              transition: "background-color 0.15s ease",
              "&:hover": {
                backgroundColor: "rgba(25, 118, 210, 0.08)",
              },
              "&.Mui-focused": {
                backgroundColor: "rgba(25, 118, 210, 0.12)",
              },
            },
          },
        }}
      />
    </div>
  );
}
