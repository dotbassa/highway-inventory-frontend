import { Box, Typography, Stack, TextField, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import type { Asset } from "../../../types";
import type { AssetFormData } from "../types";
import { ContractSelector, ElementTypeSelector } from "../../../../../components/selectors";
import { UBICACION_VIA_LABELS, UBICACION_CODIGO_LABELS } from "../constants";

interface ClassificationSectionProps {
  formData: AssetFormData;
  setFormData: (data: AssetFormData) => void;
  displayAsset: Asset | null;
  isViewMode: boolean;
  contracts: any[];
  elementTypes: any[];
  loadingMasters: boolean;
  mastersError: string | null;
}

export function ClassificationSection({
  formData,
  setFormData,
  displayAsset,
  isViewMode,
  contracts,
  elementTypes,
  loadingMasters,
  mastersError,
}: ClassificationSectionProps) {
  return (
    <Box>
      <Typography variant="subtitle2" color="primary" gutterBottom>
        Clasificación y Ubicación
      </Typography>
      <Stack spacing={2}>
        {/* Contrato */}
        {isViewMode ? (
          <TextField
            label="Contrato"
            value={displayAsset?.contract_project?.nombre || "—"}
            fullWidth
            size="small"
            disabled
            InputProps={{ readOnly: true }}
          />
        ) : (
          <ContractSelector
            value={formData.contract_project_id}
            onChange={(id) => setFormData({ ...formData, contract_project_id: id })}
            contracts={contracts}
            loading={loadingMasters}
            error={mastersError}
            required
          />
        )}

        {/* Tipo de Elemento */}
        {isViewMode ? (
          <TextField
            label="Tipo de Elemento"
            value={displayAsset?.element_type?.nombre || "—"}
            fullWidth
            size="small"
            disabled
            InputProps={{ readOnly: true }}
          />
        ) : (
          <ElementTypeSelector
            value={formData.element_type_id}
            onChange={(id) => setFormData({ ...formData, element_type_id: id })}
            elementTypes={elementTypes}
            loading={loadingMasters}
            error={mastersError}
            required
          />
        )}

        {/* Macrolocalización - Solo en view mode si existe */}
        {isViewMode && displayAsset?.macro_location && (
          <TextField
            label="Macrolocación"
            value={displayAsset?.macro_location?.nombre || "No especificada"}
            fullWidth
            size="small"
            disabled
            InputProps={{ readOnly: true }}
          />
        )}

        {/* Ubicación Vía */}
        {isViewMode ? (
          <TextField
            label="Ubicación Vía"
            value={UBICACION_VIA_LABELS[formData.ubicacion_via] || "No especificado"}
            fullWidth
            size="small"
            disabled
            InputProps={{ readOnly: true }}
          />
        ) : (
          <FormControl size="small" fullWidth>
            <InputLabel>Ubicación Vía</InputLabel>
            <Select
              label="Ubicación Vía"
              value={formData.ubicacion_via}
              onChange={(e) => setFormData({ ...formData, ubicacion_via: e.target.value })}
            >
              {Object.entries(UBICACION_VIA_LABELS).map(([value, label]) => (
                <MenuItem key={value} value={value}>
                  {label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {/* Ubicación Código de Barra */}
        {isViewMode ? (
          <TextField
            label="Ubicación Código de Barra"
            value={UBICACION_CODIGO_LABELS[formData.ubicacion_codigo_barra] || "No especificado"}
            fullWidth
            size="small"
            disabled
            InputProps={{ readOnly: true }}
          />
        ) : (
          <FormControl size="small" fullWidth>
            <InputLabel>Ubicación Código de Barra</InputLabel>
            <Select
              label="Ubicación Código de Barra"
              value={formData.ubicacion_codigo_barra || "no_aplica"}
              onChange={(e) => setFormData({ ...formData, ubicacion_codigo_barra: e.target.value })}
            >
              {Object.entries(UBICACION_CODIGO_LABELS).map(([value, label]) => (
                <MenuItem key={value} value={value}>
                  {label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </Stack>
    </Box>
  );
}
