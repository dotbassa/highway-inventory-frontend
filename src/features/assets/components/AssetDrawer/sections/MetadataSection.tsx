import { Box, Typography, Stack } from "@mui/material";
import dayjs from "dayjs";
import type { Asset } from "../../../types";

interface MetadataSectionProps {
  asset: Asset;
}

export function MetadataSection({ asset }: MetadataSectionProps) {
  return (
    <Box>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Metadatos
      </Typography>
      <Stack spacing={1}>
        <Typography variant="body2" color="text.secondary">
          <strong>ID:</strong> {asset.id}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <strong>Versión:</strong> {asset.version}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <strong>Creado:</strong> {asset.created_at && dayjs(asset.created_at).format("DD/MM/YYYY HH:mm")}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <strong>Actualizado:</strong> {asset.updated_at && dayjs(asset.updated_at).format("DD/MM/YYYY HH:mm")}
        </Typography>
        {asset.nombre_foto_codigo_barra && (
          <Typography variant="body2" color="text.secondary">
            <strong>Foto:</strong> {asset.nombre_foto_codigo_barra}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}
