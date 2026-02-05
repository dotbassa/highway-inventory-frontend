import dayjs from "dayjs";
import type { Asset } from "../../types";
import type { AssetFormData } from "./types";
import { VALID_UBICACION_VIA, VALID_UBICACION_CODIGO } from "./constants";

export const getInitialFormData = (): AssetFormData => ({
  id_interno: "",
  descripcion: "",
  fecha_instalacion: dayjs().format("YYYY-MM-DD"),
  estado: "existente",
  kilometro: "",
  tag_bim: "",
  ubicacion_via: "ascendente",
  ubicacion_codigo_barra: "no_aplica",
  georeferenciacion: "",
  contract_project_id: null,
  element_type_id: null,
  installer_id: null,
  macro_location_id: null,
});

export const assetToFormData = (asset: Asset): AssetFormData => {
  return {
    id_interno: String(asset.id_interno),
    descripcion: asset.descripcion,
    fecha_instalacion: asset.fecha_instalacion,
    estado: asset.estado,
    kilometro:
      asset.kilometro !== null && asset.kilometro !== undefined
        ? String(asset.kilometro)
        : "",
    tag_bim: asset.tag_bim || "",
    ubicacion_via: VALID_UBICACION_VIA.includes(asset.ubicacion_via as any)
      ? asset.ubicacion_via
      : "ascendente",
    ubicacion_codigo_barra: VALID_UBICACION_CODIGO.includes(
      asset.ubicacion_codigo_barra as any,
    )
      ? asset.ubicacion_codigo_barra
      : "no_aplica",
    georeferenciacion: asset.georeferenciacion
      ? typeof asset.georeferenciacion === "string"
        ? asset.georeferenciacion
        : `${asset.georeferenciacion.lat}, ${asset.georeferenciacion.lng}`
      : "",
    contract_project_id: asset.contract_project?.id || null,
    element_type_id: asset.element_type?.id || null,
    installer_id: asset.installer?.id || asset.instalador?.id || null,
    macro_location_id: asset.macro_location?.id || null,
  };
};
