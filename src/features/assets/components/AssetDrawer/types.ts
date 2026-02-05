import type { Asset } from "../../types";

export interface AssetDrawerProps {
  open: boolean;
  onClose: () => void;
  asset: Asset | null;
  mode?: "view" | "edit" | "create";
  onSave?: () => void;
}

export interface AssetFormData {
  id_interno: string;
  descripcion: string;
  fecha_instalacion: string;
  estado: "nuevo" | "existente" | "retirado";
  kilometro: string;
  tag_bim: string;
  ubicacion_via: string;
  ubicacion_codigo_barra: string;
  georeferenciacion: string;
  contract_project_id: number | null;
  element_type_id: number | null;
  installer_id: number | null;
  macro_location_id: number | null;
}

export interface ImagePreview {
  file: File;
  preview: string;
}
