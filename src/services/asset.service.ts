import { authApi } from "./auth.service";
import { ASSETS_ENDPOINTS } from "../config/api.config";
import type { Asset, PagedResponse } from "../features/assets/types";

/**
 * Servicio para gestión de assets
 * Estandarizado con el patrón de report.service.ts y auth.service.ts
 */

/**
 * Parámetros para listar assets
 */
export interface ListAssetsParams {
  pageSize: number;
  page: number;
  sortField?: string;
  // Filtros
  q?: string;
  id_interno?: string;
  tag_bim?: string;
  estado?: string;
  contract_project_id?: string;
  element_type_id?: string;
  installer_id?: string;
  macro_location_id?: string;
  fecha_instalacion_desde?: string;
  fecha_instalacion_hasta?: string;
}

export const assetService = {
  /**
   * Lista assets con paginación y filtros
   * GET /api/v1/assets
   *
   * @param params - Parámetros de paginación, ordenamiento y búsqueda
   * @returns Promise con la respuesta paginada
   */
  list: async (params: ListAssetsParams): Promise<PagedResponse<Asset>> => {
    try {
      const sp = new URLSearchParams();

      // Paginación (soportada por el backend)
      sp.set("skip", String(params.page * params.pageSize));
      sp.set("limit", String(params.pageSize));
      sp.set("include_relationships", "true");

      // Filtros - solo agregar si tienen valor
      if (params.q?.trim()) sp.set("q", params.q.trim());
      if (params.id_interno?.trim())
        sp.set("id_interno", params.id_interno.trim());
      if (params.tag_bim?.trim()) sp.set("tag_bim", params.tag_bim.trim());
      if (params.estado?.trim()) sp.set("estado", params.estado.trim());
      if (params.contract_project_id?.trim())
        sp.set("contract_project_id", params.contract_project_id.trim());
      if (params.element_type_id?.trim())
        sp.set("element_type_id", params.element_type_id.trim());
      if (params.installer_id?.trim())
        sp.set("installer_id", params.installer_id.trim());
      if (params.macro_location_id?.trim())
        sp.set("macro_location_id", params.macro_location_id.trim());
      if (params.fecha_instalacion_desde?.trim())
        sp.set(
          "fecha_instalacion_desde",
          params.fecha_instalacion_desde.trim()
        );
      if (params.fecha_instalacion_hasta?.trim())
        sp.set(
          "fecha_instalacion_hasta",
          params.fecha_instalacion_hasta.trim()
        );

      // Construir URL sin trailing slash (crítico para evitar 307)
      const url = `${ASSETS_ENDPOINTS.BASE}?${sp.toString()}`;

      const response = await authApi.get<PagedResponse<Asset>>(url);

      return response.data;
    } catch (error: any) {
      // Ignorar errores de cancelación (son normales)
      if (
        error.name === "AbortError" ||
        error.name === "CanceledError" ||
        error.code === "ERR_CANCELED"
      ) {
        throw error;
      }

      // Extraer mensaje de error (patrón estandarizado con report.service.ts)
      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          error.message ||
          "Error al cargar los activos"
      );
    }
  },

  /**
   * Obtiene un asset por ID
   * GET /api/v1/assets/{id}
   *
   * @param id - ID del asset
   * @returns Promise con el asset
   */
  getById: async (id: string): Promise<Asset> => {
    try {
      const response = await authApi.get<Asset>(
        `${ASSETS_ENDPOINTS.BASE}${id}`
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          error.message ||
          "Error al cargar el activo"
      );
    }
  },

  /**
   * Crea un nuevo asset
   * POST /api/v1/assets/
   *
   * @param data - Datos del asset a crear (puede ser JSON o FormData)
   * @returns Promise con el asset creado
   */
  create: async (data: Partial<Asset> | FormData): Promise<Asset> => {
    try {
      // Si es FormData, axios automáticamente establece el Content-Type correcto
      const response = await authApi.post<Asset>(ASSETS_ENDPOINTS.BASE, data);
      return response.data;
    } catch (error: any) {
      // Ignorar errores de cancelación
      if (
        error.name === "AbortError" ||
        error.name === "CanceledError" ||
        error.code === "ERR_CANCELED"
      ) {
        throw error;
      }

      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          error.message ||
          "Error al crear el activo"
      );
    }
  },

  /**
   * Actualiza un asset existente
   * PATCH /api/v1/assets/{id}/
   *
   * IMPORTANTE: Ahora acepta FormData con multipart/form-data para imágenes
   * Al igual que create, puede recibir FormData con la imagen adjunta
   *
   * @param id - ID del asset a actualizar
   * @param data - Datos actualizados (puede ser JSON o FormData con imagen)
   * @returns Promise con el asset actualizado
   */
  update: async (
    id: string | number,
    data: Partial<Asset> | FormData
  ): Promise<Asset> => {
    try {
      // Axios automáticamente detecta FormData y establece Content-Type: multipart/form-data
      const response = await authApi.patch<Asset>(
        `${ASSETS_ENDPOINTS.BASE}${id}`,
        data
      );
      return response.data;
    } catch (error: any) {
      // Ignorar errores de cancelación
      if (
        error.name === "AbortError" ||
        error.name === "CanceledError" ||
        error.code === "ERR_CANCELED"
      ) {
        throw error;
      }

      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          error.message ||
          "Error al actualizar el activo"
      );
    }
  },

  /**
   * Elimina un asset
   * DELETE /api/v1/assets/{id}/
   *
   * @param id - ID del asset a eliminar
   * @returns Promise que se resuelve cuando se elimina
   */
  delete: async (id: string | number): Promise<void> => {
    try {
      await authApi.delete(`${ASSETS_ENDPOINTS.BASE}${id}`);
    } catch (error: any) {
      // Ignorar errores de cancelación
      if (
        error.name === "AbortError" ||
        error.name === "CanceledError" ||
        error.code === "ERR_CANCELED"
      ) {
        throw error;
      }

      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          error.message ||
          "Error al eliminar el activo"
      );
    }
  },
};
