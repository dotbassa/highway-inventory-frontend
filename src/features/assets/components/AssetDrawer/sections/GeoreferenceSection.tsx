import { Box, Typography, Stack, TextField, IconButton, CircularProgress } from "@mui/material";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import type { AssetFormData } from "../types";

interface GeoreferenceSectionProps {
  formData: AssetFormData;
  setFormData: (data: AssetFormData) => void;
  isViewMode: boolean;
  gettingLocation: boolean;
  handleGetLocation: () => void;
}

export function GeoreferenceSection({
  formData,
  setFormData,
  isViewMode,
  gettingLocation,
  handleGetLocation,
}: GeoreferenceSectionProps) {
  return (
    <Box>
      <Typography variant="subtitle2" color="primary" gutterBottom>
        Georreferenciación
      </Typography>
      <Stack spacing={2}>
        <TextField
          label="Coordenadas (Latitud, Longitud)"
          value={formData.georeferenciacion}
          onChange={(e) => setFormData({ ...formData, georeferenciacion: e.target.value })}
          fullWidth
          size="small"
          placeholder="-33.4489, -70.6693"
          helperText="Formato: latitud, longitud (ejemplo: -33.4489, -70.6693)"
          InputProps={{
            readOnly: isViewMode,
            endAdornment: !isViewMode && (
              <IconButton
                onClick={handleGetLocation}
                disabled={gettingLocation}
                size="small"
                color="primary"
                title="Obtener ubicación actual"
              >
                {gettingLocation ? <CircularProgress size={20} /> : <MyLocationIcon />}
              </IconButton>
            ),
          }}
        />
      </Stack>
    </Box>
  );
}
