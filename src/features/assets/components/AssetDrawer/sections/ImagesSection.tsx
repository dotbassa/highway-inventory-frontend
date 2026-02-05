import { Box, Stack, Typography, Grid, Button, Card, CardMedia, IconButton, CircularProgress } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import AddIcon from "@mui/icons-material/Add";
import { DeleteIcon } from "lucide-react";
import type { Asset } from "../../../types";
import type { ImagePreview } from "../types";

interface ImagesSectionProps {
  images: ImagePreview[];
  displayAsset: Asset | null;
  isViewMode: boolean;
  photoUrl: string | null;
  handleImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleRemoveImage: (index: number) => void;
}

export function ImagesSection({
  images,
  displayAsset,
  isViewMode,
  photoUrl,
  handleImageChange,
  handleRemoveImage,
}: ImagesSectionProps) {
  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <ImageIcon color="primary" />
        <Typography variant="subtitle2" color="text.secondary">
          Imágenes del Activo
        </Typography>
      </Stack>
      <Grid container spacing={2}>
        {/* Botón para subir imagen - Solo en edit/create */}
        {!isViewMode && (
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Button
              variant="outlined"
              fullWidth
              sx={{
                height: 140,
                borderStyle: "dashed",
                borderWidth: 2,
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
              component="label"
            >
              <AddIcon fontSize="large" />
              <Typography variant="body2">Agregar Imagen</Typography>
              <input type="file" hidden accept="image/*" onChange={handleImageChange} />
            </Button>
          </Grid>
        )}

        {/* Previsualizaciones de imágenes cargadas */}
        {images.map((img, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
            <Card sx={{ height: 140, position: "relative" }}>
              <CardMedia
                component="img"
                image={img.preview}
                alt={`Preview ${index + 1}`}
                sx={{ height: "100%", objectFit: "cover" }}
              />
              <IconButton
                size="small"
                color="error"
                onClick={() => handleRemoveImage(index)}
                sx={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 1)",
                  },
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Card>
          </Grid>
        ))}

        {/* Imagen existente desde el backend - Mostrar si hay URL cargada */}
        {displayAsset?.nombre_foto_codigo_barra && photoUrl && (
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Card sx={{ height: 140, position: "relative" }}>
              <CardMedia
                component="img"
                image={photoUrl}
                alt="Foto código de barra"
                sx={{
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Card>
          </Grid>
        )}

        {/* Mostrar placeholder si tiene nombre de foto pero no se ha cargado aún */}
        {displayAsset?.nombre_foto_codigo_barra && !photoUrl && (
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                height: 140,
                position: "relative",
                backgroundColor: "#f5f5f5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box sx={{ textAlign: "center", padding: 2 }}>
                <CircularProgress size={24} sx={{ mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Cargando foto...
                </Typography>
              </Box>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
