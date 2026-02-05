/**
 * AssetViewSection - Vista compacta tipo cards para modo view
 */

import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid as Grid,
  Stack,
  Typography,
} from "@mui/material";
//import dayjs from "dayjs";
//import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CategoryIcon from "@mui/icons-material/Category";
import BusinessIcon from "@mui/icons-material/Business";
import EngineeringIcon from "@mui/icons-material/Engineering";
import TagIcon from "@mui/icons-material/Tag";
import InfoIcon from "@mui/icons-material/Info";
import { UBICACION_VIA_LABELS, UBICACION_CODIGO_LABELS } from "../constants";
import type { Asset } from "../../../types";

interface AssetViewSectionProps {
  asset: Asset;
  photoUrl: string | null;
}

const InfoRow = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
}) => (
  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ py: 0.5 }}>
    {icon && (
      <Box sx={{ color: "text.secondary", display: "flex", fontSize: 18 }}>
        {icon}
      </Box>
    )}
    <Box>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: "block", fontSize: "0.7rem" }}
      >
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{ fontWeight: 500, textTransform: "capitalize" }}
      >
        {value || "—"}
      </Typography>
    </Box>
  </Stack>
);

export function AssetViewSection({ asset, photoUrl }: AssetViewSectionProps) {
  const estadoColors: Record<string, string> = {
    nuevo: "#4caf50",
    existente: "#2196f3",
    retirado: "#f44336",
  };

  return (
    <Grid container spacing={2}>
      {/* Columna Izquierda: Información */}
      <Grid size={{ xs: 12, md: 7 }}>
        <Stack spacing={2}>
          {/* Card: Información General */}
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent sx={{ pb: 2, "&:last-child": { pb: 2 } }}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ mb: 1.5 }}
              >
                <InfoIcon fontSize="small" color="primary" />
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="primary"
                >
                  Información General
                </Typography>
              </Stack>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <InfoRow
                    label="ID Interno"
                    value={asset.id_interno}
                    icon={<TagIcon fontSize="small" />}
                  />
                </Grid>
                <Grid size={6}>
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{ py: 0.5 }}
                  >
                    <Box
                      sx={{
                        color: "text.secondary",
                        display: "flex",
                        fontSize: 18,
                      }}
                    >
                      <InfoIcon fontSize="small" />
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", fontSize: "0.7rem" }}
                      >
                        Estado
                      </Typography>
                      <Chip
                        label={asset.estado}
                        size="small"
                        sx={{
                          backgroundColor:
                            estadoColors[asset.estado] || "#757575",
                          color: "#fff",
                          fontWeight: 500,
                          height: 22,
                          textTransform: "capitalize",
                        }}
                      />
                    </Box>
                  </Stack>
                </Grid>
                <Grid size={12}>
                  <InfoRow label="Descripción" value={asset.descripcion} />
                </Grid>
                {/* <Grid size={6}>
                  <InfoRow
                    label="Fecha Instalación"
                    value={dayjs(asset.fecha_instalacion).format("DD/MM/YYYY")}
                    icon={<CalendarTodayIcon fontSize="small" />}
                  />
                </Grid> */}
                <Grid size={6}>
                  <InfoRow
                    label="Tag BIM"
                    value={asset.tag_bim || "—"}
                    icon={<TagIcon fontSize="small" />}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Card: Clasificación */}
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent sx={{ pb: 2, "&:last-child": { pb: 2 } }}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ mb: 1.5 }}
              >
                <CategoryIcon fontSize="small" color="primary" />
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="primary"
                >
                  Clasificación
                </Typography>
              </Stack>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <InfoRow
                    label="Contrato"
                    value={asset.contract_project?.nombre || "—"}
                    icon={<BusinessIcon fontSize="small" />}
                  />
                </Grid>
                <Grid size={6}>
                  <InfoRow
                    label="Tipo de Elemento"
                    value={asset.element_type?.nombre || "—"}
                    icon={<CategoryIcon fontSize="small" />}
                  />
                </Grid>
                <Grid size={12}>
                  <InfoRow
                    label="Instalador"
                    value={asset.installer?.nombre || "—"}
                    icon={<EngineeringIcon fontSize="small" />}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Card: Ubicación */}
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent sx={{ pb: 2, "&:last-child": { pb: 2 } }}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ mb: 1.5 }}
              >
                <LocationOnIcon fontSize="small" color="primary" />
                <Typography
                  variant="subtitle2"
                  fontWeight={600}
                  color="primary"
                >
                  Ubicación
                </Typography>
              </Stack>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <InfoRow
                    label="Ubicación Vía"
                    value={
                      UBICACION_VIA_LABELS[asset.ubicacion_via] ||
                      asset.ubicacion_via ||
                      "—"
                    }
                  />
                </Grid>
                <Grid size={6}>
                  <InfoRow
                    label="Ubicación Código Barra"
                    value={
                      UBICACION_CODIGO_LABELS[asset.ubicacion_codigo_barra] ||
                      asset.ubicacion_codigo_barra ||
                      "—"
                    }
                  />
                </Grid>
                {asset.kilometro !== null && asset.kilometro !== undefined && (
                  <Grid size={6}>
                    <InfoRow
                      label="Kilómetro"
                      value={asset.kilometro}
                      icon={<LocationOnIcon fontSize="small" />}
                    />
                  </Grid>
                )}
                {asset.georeferenciacion && (
                  <Grid size={12}>
                    <InfoRow
                      label="Georeferenciación"
                      value={
                        typeof asset.georeferenciacion === "string"
                          ? asset.georeferenciacion
                          : `${asset.georeferenciacion.lat}, ${asset.georeferenciacion.lng}`
                      }
                      icon={<LocationOnIcon fontSize="small" />}
                    />
                  </Grid>
                )}
                {asset.macro_location && (
                  <>
                    <Grid size={12}>
                      <InfoRow
                        label="Macrolocalización"
                        value={asset.macro_location.nombre}
                      />
                    </Grid>
                    {asset.macro_location.km_inicial && (
                      <Grid size={6}>
                        <InfoRow
                          label="KM Inicial"
                          value={asset.macro_location.km_inicial}
                        />
                      </Grid>
                    )}
                    {asset.macro_location.km_final && (
                      <Grid size={6}>
                        <InfoRow
                          label="KM Final"
                          value={asset.macro_location.km_final}
                        />
                      </Grid>
                    )}
                    {asset.macro_location.georeferencia_inicial && (
                      <Grid size={6}>
                        <InfoRow
                          label="Georef. Inicial"
                          value={asset.macro_location.georeferencia_inicial}
                          icon={<LocationOnIcon fontSize="small" />}
                        />
                      </Grid>
                    )}
                    {asset.macro_location.georeferencia_final && (
                      <Grid size={6}>
                        <InfoRow
                          label="Georef. Final"
                          value={asset.macro_location.georeferencia_final}
                          icon={<LocationOnIcon fontSize="small" />}
                        />
                      </Grid>
                    )}
                  </>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Stack>
      </Grid>

      {/* Columna Derecha: Foto */}
      <Grid size={{ xs: 12, md: 5 }}>
        <Card
          variant="outlined"
          sx={{ borderRadius: 2, height: "100%", minHeight: 400 }}
        >
          <CardContent sx={{ p: 0, height: "100%", "&:last-child": { pb: 0 } }}>
            {photoUrl ? (
              <Box
                component="img"
                src={photoUrl}
                alt={`Foto del activo ${asset.id_interno}`}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />
            ) : (
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#f5f5f5",
                  borderRadius: 2,
                }}
              >
                <Stack alignItems="center" spacing={1}>
                  <InfoIcon sx={{ fontSize: 64, color: "#ccc" }} />
                  <Typography variant="body2" color="text.secondary">
                    Sin foto disponible
                  </Typography>
                </Stack>
              </Box>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
