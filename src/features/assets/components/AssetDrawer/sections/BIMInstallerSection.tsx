import { Box, Typography, Stack, TextField } from "@mui/material";
import type { Asset } from "../../../types";
import type { AssetFormData } from "../types";
import { InstallerSelector } from "../../../../../components/selectors";

interface BIMInstallerSectionProps {
  formData: AssetFormData;
  setFormData: (data: AssetFormData) => void;
  displayAsset: Asset | null;
  isViewMode: boolean;
  installers: any[];
  loadingMasters: boolean;
  mastersError: string | null;
}

export function BIMInstallerSection({
  formData,
  setFormData,
  displayAsset,
  isViewMode,
  installers,
  loadingMasters,
  mastersError,
}: BIMInstallerSectionProps) {
  return (
    <Box>
      <Typography variant="subtitle2" color="primary" gutterBottom>
        Datos BIM e Instalación
      </Typography>
      <Stack spacing={2}>
        <TextField
          label="Tag BIM"
          value={formData.tag_bim}
          onChange={(e) => setFormData({ ...formData, tag_bim: e.target.value })}
          fullWidth
          size="small"
          placeholder="BIM-XXX-YYYY-2025"
          helperText="Identificador único en el modelo BIM"
          InputProps={{ readOnly: isViewMode }}
        />

        {isViewMode ? (
          <>
            <TextField
              label="Instalador"
              value={displayAsset?.installer?.nombre || displayAsset?.instalador?.nombre || "—"}
              fullWidth
              size="small"
              disabled
              InputProps={{ readOnly: true }}
            />
            {(displayAsset?.installer?.rut || displayAsset?.instalador?.rut) && (
              <TextField
                label="RUT Instalador"
                value={displayAsset?.installer?.rut || displayAsset?.instalador?.rut || "—"}
                fullWidth
                size="small"
                disabled
                InputProps={{ readOnly: true }}
              />
            )}
          </>
        ) : (
          <InstallerSelector
            value={formData.installer_id}
            onChange={(id) => setFormData({ ...formData, installer_id: id })}
            installers={installers}
            loading={loadingMasters}
            error={mastersError}
            required
          />
        )}
      </Stack>
    </Box>
  );
}
