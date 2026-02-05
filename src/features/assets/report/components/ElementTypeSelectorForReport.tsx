import { Autocomplete, TextField, CircularProgress } from "@mui/material";
import { Box } from "lucide-react";
import { useElementTypes } from "../../hooks";

interface ElementTypeSelectorForReportProps {
  value: string;
  onChange: (elementTypeName: string) => void;
  disabled?: boolean;
}

export default function ElementTypeSelectorForReport({
  value,
  onChange,
  disabled = false,
}: ElementTypeSelectorForReportProps) {
  const { loading, error, elementTypes } = useElementTypes();
  const elementTypesList = Array.isArray(elementTypes) ? elementTypes : [];

  return (
    <div className="reports-form-field">
      <label className="reports-form-label">
        <Box size={20} />
        Tipo de Elemento (Opcional)
      </label>
      <Autocomplete
        fullWidth
        options={elementTypesList}
        getOptionLabel={(option) => option.nombre}
        loading={loading}
        disabled={disabled || loading}
        value={elementTypesList.find((e) => e.nombre === value) || null}
        onChange={(_, newValue) => {
          onChange(newValue?.nombre || "");
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder="Busca y selecciona un tipo de elemento"
            variant="outlined"
            size="medium"
            helperText={
              error ? error : "Deja vacío para incluir todos los tipos"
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
          error
            ? "Error cargando tipos de elementos"
            : "No se encontraron tipos de elementos"
        }
        loadingText="Cargando tipos de elementos..."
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
