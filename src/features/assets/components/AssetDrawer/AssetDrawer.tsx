import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Typography,
  IconButton,
  Box,
  Button,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import ImageIcon from "@mui/icons-material/Image";
import type { AssetDrawerProps } from "./types";
import { useAssetDrawer } from "./useAssetDrawer";
import {
  AssetViewSection,
  BasicInfoSection,
  BIMInstallerSection,
  ClassificationSection,
  GeoreferenceSection,
  ImagesSection,
  MetadataSection,
} from "./sections";

export function AssetDrawer({
  open,
  onClose,
  asset,
  mode = "view",
  onSave,
}: AssetDrawerProps) {
  const {
    isViewMode,
    isEditMode,
    isCreateMode,
    formData,
    setFormData,
    images,
    saving,
    gettingLocation,
    displayAsset,
    loadingDetails,
    photoUrl,
    loadingMasters,
    mastersError,
    contracts,
    elementTypes,
    installers,
    handleImageChange,
    handleRemoveImage,
    handleGetLocation,
    handleSubmit,
  } = useAssetDrawer({ asset, mode, open, onSave, onClose });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={isViewMode ? "lg" : "md"}
      fullWidth
      PaperProps={{ sx: { borderRadius: 2 } }}
    >
      <DialogTitle>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            {isViewMode && <ImageIcon color="info" />}
            {isEditMode && <SaveIcon color="primary" />}
            {isCreateMode && <AddIcon color="success" />}
            <Typography variant="h6">
              {isViewMode &&
                `Detalle de Activo con ID Interno: ${displayAsset?.id_interno}`}
              {isEditMode && `Editar: ${displayAsset?.id_interno}`}
              {isCreateMode && "Crear Nuevo Activo"}
            </Typography>
          </Stack>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent dividers sx={{ p: isViewMode ? 3 : 2 }}>
        {loadingDetails ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              py: 6,
            }}
          >
            <CircularProgress />
          </Box>
        ) : isViewMode && displayAsset ? (
          <AssetViewSection asset={displayAsset} photoUrl={photoUrl} />
        ) : (
          <Stack spacing={3} sx={{ py: 2 }}>
            <BasicInfoSection
              formData={formData}
              setFormData={setFormData}
              isViewMode={isViewMode}
              isEditMode={isEditMode}
            />

            <BIMInstallerSection
              formData={formData}
              setFormData={setFormData}
              displayAsset={displayAsset}
              isViewMode={isViewMode}
              installers={installers}
              loadingMasters={loadingMasters}
              mastersError={mastersError}
            />

            <ClassificationSection
              formData={formData}
              setFormData={setFormData}
              displayAsset={displayAsset}
              isViewMode={isViewMode}
              contracts={contracts}
              elementTypes={elementTypes}
              loadingMasters={loadingMasters}
              mastersError={mastersError}
            />

            <GeoreferenceSection
              formData={formData}
              setFormData={setFormData}
              isViewMode={isViewMode}
              gettingLocation={gettingLocation}
              handleGetLocation={handleGetLocation}
            />

            <ImagesSection
              images={images}
              displayAsset={displayAsset}
              isViewMode={isViewMode}
              photoUrl={photoUrl}
              handleImageChange={handleImageChange}
              handleRemoveImage={handleRemoveImage}
            />

            {isEditMode && displayAsset && (
              <MetadataSection asset={displayAsset} />
            )}
          </Stack>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button variant="outlined" onClick={onClose} disabled={saving}>
          {isViewMode ? "Cerrar" : "Cancelar"}
        </Button>
        {!isViewMode && (
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={saving}
            startIcon={
              saving ? (
                <CircularProgress size={16} />
              ) : isEditMode ? (
                <SaveIcon />
              ) : (
                <AddIcon />
              )
            }
          >
            {saving
              ? "Guardando..."
              : isEditMode
              ? "Guardar cambios"
              : "Crear activo"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
