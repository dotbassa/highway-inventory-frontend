/**
 * Constantes y valores por defecto
 */

import type { Filters } from "../types";

// Configuración para usar datos mock o reales
// Cambiar a 'false' para usar la API real en lugar de datos mock
export const USE_MOCK_DATA = false;

// Filtros por defecto
export const defaultFilters: Filters = {
  q: "",
  id_interno: "",
  tag_bim: "",
  estado: "",
  contract_project_id: "",
  element_type_id: "",
  installer_id: "",
  macro_location_id: "",
  fecha_instalacion_desde: "",
  fecha_instalacion_hasta: "",
};

// Keys para cache en localStorage
export const CACHE_KEYS = {
  MASTERS: "masters_cache",
} as const;
