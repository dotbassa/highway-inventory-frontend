/**
 * Tipos de datos para Assets
 */

export type Id = number;

export type Asset = {
  id: Id;
  id_interno: number | string;
  descripcion: string;
  estado: "nuevo" | "existente" | "retirado";
  fecha_instalacion: string; // ISO date: "2025-11-14"
  ubicacion_via: "no_mencionado" | "ascendente" | "descendente" | string; // Enum backend
  ubicacion_codigo_barra:
    | "no_mencionado"
    | "lado_izquierdo_y_lado_derecho"
    | string; // Enum backend
  tag_bim?: string | null;
  kilometro?: number | null;
  instalador?: {
    id: Id;
    nombre: string;
    rut?: string;
    activo?: boolean;
    created_at?: string;
    updated_at?: string;
  } | null;
  installer?: {
    id: Id;
    nombre: string;
    rut?: string;
    activo?: boolean;
    created_at?: string;
    updated_at?: string;
  } | null;
  contract_project?: {
    id: Id;
    nombre: string;
    created_at?: string;
    updated_at?: string;
  } | null;
  element_type?: {
    id: Id;
    nombre: string;
    created_at?: string;
    updated_at?: string;
  } | null;
  macro_location?: {
    id: Id;
    nombre: string;
    km_inicial?: string;
    km_final?: string;
    georeferencia_inicial?: string;
    georeferencia_final?: string;
    created_at?: string;
    updated_at?: string;
  } | null;
  georeferenciacion?: string | { lat: number; lng: number } | null;
  nombre_foto_codigo_barra?: string | null;
  version: number;
  created_at: string; // ISO timestamp
  updated_at: string; // ISO timestamp
};

export type PagedResponse<T> = {
  items: T[];
  total: number;
};

export type MasterItem = {
  id: Id;
  nombre: string;
};

export type Filters = {
  // Búsqueda general
  q: string;

  // Filtros de coincidencia exacta
  id_interno: string;
  tag_bim: string;

  // Filtros por categoría/relación
  estado: "" | "nuevo" | "existente" | "retirado";
  contract_project_id: string;
  element_type_id: string;
  installer_id: string;
  macro_location_id: string;

  // Filtros por fecha (formato YYYY-MM-DD)
  fecha_instalacion_desde: string;
  fecha_instalacion_hasta: string;
};
