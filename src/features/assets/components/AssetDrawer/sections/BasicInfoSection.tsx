import {
  Box,
  Typography,
  Stack,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import type { AssetFormData } from "../types";
import { ESTADO_LABELS } from "../constants";

interface BasicInfoSectionProps {
  formData: AssetFormData;
  setFormData: (data: AssetFormData) => void;
  isViewMode: boolean;
  isEditMode: boolean;
}

export function BasicInfoSection({
  formData,
  setFormData,
  isViewMode,
  isEditMode,
}: BasicInfoSectionProps) {
  return (
    <Box>
      <Typography variant="subtitle2" color="primary" gutterBottom>
        Información Básica
      </Typography>
      <Stack spacing={2}>
        <TextField
          label="ID Interno"
          value={formData.id_interno}
          onChange={(e) =>
            setFormData({ ...formData, id_interno: e.target.value })
          }
          fullWidth
          size="small"
          required
          disabled={isEditMode || isViewMode}
          InputProps={{ readOnly: isViewMode }}
          helperText={
            isEditMode
              ? "No se puede modificar"
              : "Identificador único del activo"
          }
        />
        <TextField
          label="Descripción"
          value={formData.descripcion}
          onChange={(e) =>
            setFormData({ ...formData, descripcion: e.target.value })
          }
          fullWidth
          size="small"
          multiline
          rows={2}
          required
          InputProps={{ readOnly: isViewMode }}
        />
        <TextField
          label="Fecha de Instalación"
          type="date"
          value={formData.fecha_instalacion}
          onChange={(e) =>
            setFormData({ ...formData, fecha_instalacion: e.target.value })
          }
          fullWidth
          size="small"
          InputLabelProps={{ shrink: true }}
          InputProps={{ readOnly: isViewMode }}
        />
        <TextField
          label="Kilómetro"
          type="number"
          value={formData.kilometro}
          onChange={(e) =>
            setFormData({ ...formData, kilometro: e.target.value })
          }
          fullWidth
          size="small"
          InputProps={{
            readOnly: isViewMode,
            inputProps: { step: "0.001", min: "0" },
          }}
          helperText="Kilómetro de ubicación del activo"
        />
        <FormControl size="small" fullWidth disabled={isViewMode}>
          <InputLabel>Estado</InputLabel>
          <Select
            label="Estado"
            value={formData.estado}
            onChange={(e) =>
              setFormData({ ...formData, estado: e.target.value as any })
            }
            readOnly={isViewMode}
          >
            {Object.entries(ESTADO_LABELS).map(([value, label]) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
    </Box>
  );
}
