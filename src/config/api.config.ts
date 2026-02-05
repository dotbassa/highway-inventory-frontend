/**
 * API Configuration
 *
 * Configuración centralizada de todas las rutas de la API.
 * Solo se necesita configurar VITE_API_URL en .env
 * Las rutas están definidas aquí como constantes.
 * Auto-detecta el protocolo (HTTP/HTTPS) según el contexto del sitio.
 */

/**
 * Función para normalizar la URL de la API
 * CRÍTICO: Fuerza HTTPS y elimina trailing slashes
 */
function normalizeApiUrl(url: string | undefined): string {
  if (!url) {
    return "";
  }

  let normalizedUrl = url;

  // SIEMPRE forzar HTTPS para producción (org-name.cl)
  // Esto previene mixed content errors y CSP violations
  if (normalizedUrl.includes("org-name.cl")) {
    normalizedUrl = normalizedUrl.replace(/^http:/, "https:");
  }

  // Para cualquier sitio HTTPS, forzar HTTPS en la API
  if (typeof window !== "undefined" && window.location.protocol === "https:") {
    normalizedUrl = normalizedUrl.replace(/^http:/, "https:");
  }

  // CRÍTICO: Eliminar trailing slash para evitar 307 redirects
  normalizedUrl = normalizedUrl.replace(/\/$/, "");

  return normalizedUrl;
}

// RUNTIME normalization - se ejecuta cuando se importa el módulo
const rawApiUrl = import.meta.env.VITE_API_URL;

// Base URL de la API normalizada (sin trailing slash, con HTTPS forzado)
export const API_BASE_URL = normalizeApiUrl(rawApiUrl);

// Modo producción
export const IS_PRODUCTION = import.meta.env.VITE_PRODUCTION_MODE === "true";

/**
 * AUTH ENDPOINTS
 * Rutas de autenticación y autorización
 */
export const AUTH_ENDPOINTS = {
  // Públicos (sin autenticación)
  LOGIN: "/api/public/v1/auth/login",
} as const;

export const MASTERDATA_ENDPOINTS = {
  BASE: "/api/v1/master-data/",
} as const;

/**
 * ASSETS ENDPOINTS
 * Gestión de activos/elementos viales
 */

export const ASSETS_ENDPOINTS = {
  BASE: "/api/v1/assets/",
  BULK: "/api/v1/assets/bulk/",
  BULK_PHOTOS: "/api/v1/assets/bulk/photos/",
  SYNC: "/api/v1/assets/sync/",
  BY_TAG_BIM: "/api/v1/assets/by-tag-bim/",
  REPORTS_EXCEL: "/api/v1/assets/report/excel",
  REPORTS_EXCEL_INSTALLERS: "/api/v1/assets/report/excel/installers",
  REPORTS_EXCEL_STATUS: (taskId: string) =>
    `/api/v1/assets/report/excel/${taskId}/status`,
  REPORTS_EXCEL_DOWNLOAD: (taskId: string) =>
    `/api/v1/assets/report/excel/${taskId}/download`,
  REPORTS_KMZ: "/api/v1/assets/report/kmz",
  PUBLIC_BY_ID_INTERNO: "/api/public/v1/assets/by-id-interno/",
} as const;

/**
 * CONFLICTIVE ASSETS ENDPOINTS
 * Gestión de activos en conflicto
 */
export const CONFLICTIVE_ASSETS_ENDPOINTS = {
  BASE: "/api/v1/conflictive-assets/",
} as const;

/**
 * USERS ENDPOINTS
 * Gestión de usuarios
 */
export const USERS_ENDPOINTS = {
  BASE: "/api/v1/users/",
  BY_RUT: "/api/v1/users/rut/",
} as const;

/**
 * CONTRACT PROJECTS ENDPOINTS
 * Gestión de contratos y proyectos
 */
export const CONTRACT_PROJECTS_ENDPOINTS = {
  BASE: "/api/v1/contract-projects/",
  BY_NOMBRE: (nombre: string) => `/api/v1/contract-projects/nombre/${nombre}/`,
  UPDATE: (id: string | number) => `/api/v1/contract-projects/${id}/`,
  DELETE: (id: string | number) => `/api/v1/contract-projects/${id}/`,
} as const;

/**
 * ELEMENT TYPES ENDPOINTS
 * CRUD de tipos de elementos viales
 */
export const ELEMENT_TYPES_ENDPOINTS = {
  BASE: "/api/v1/element-types/",
} as const;

/**
 * INSTALLERS ENDPOINTS
 * CRUD de instaladores
 */
export const INSTALLERS_ENDPOINTS = {
  BASE: "/api/v1/installers/",
  BY_RUT: (rut: string) => `/api/v1/installers/rut/${rut}/`,
} as const;

/**
 * MACRO LOCATIONS ENDPOINTS
 * Gestión de macrolocalizaciones
 */
export const MACRO_LOCATIONS_ENDPOINTS = {
  BASE: "/api/v1/macro-locations/",
  BY_NOMBRE: "/api/v1/macro-locations/nombre/",
  UPDATE: (id: string | number) => `/api/v1/macro-locations/${id}/`,
  DELETE: (id: string | number) => `/api/v1/macro-locations/${id}/`,
} as const;

/**
 * HEALTH & MASTER DATA
 */
export const SYSTEM_ENDPOINTS = {
  HEALTH: "/api/v1/health/",
  MASTER_DATA: "/api/v1/master-data/",
} as const;

/**
 * PDF ENDPOINTS
 * Rutas para generación y manejo de PDFs
 */
export const PDF_ENDPOINTS = {
  GENERATE: "/api/v1/pdf/generate/",
} as const;

/**
 * Helper para construir URLs completas
 * Combina la URL base con el endpoint específico
 * GARANTIZA que no haya trailing slashes ni dobles slashes
 */
export const buildApiUrl = (endpoint: string): string => {
  if (!API_BASE_URL) {
    throw new Error(
      "VITE_API_URL no está configurado. Por favor, configura esta variable en tu archivo .env",
    );
  }

  // Asegurar que el endpoint comience con /
  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  // Construir URL sin trailing slash
  const fullUrl = `${API_BASE_URL}${normalizedEndpoint}`;

  // Eliminar trailing slash si existe (excepto si es solo el dominio)
  return fullUrl.replace(/\/$/, "");
};

/**
 * Helper para validar que la API base esté configurada
 * Debe llamarse al inicio de la aplicación
 */
export const validateApiConfig = (): void => {
  if (!API_BASE_URL) {
    throw new Error(
      "Configuración de API inválida. VITE_API_URL no está definido en .env",
    );
  }
};
