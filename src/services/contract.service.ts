import { authApi } from "./auth.service";
import { CONTRACT_PROJECTS_ENDPOINTS } from "../config/api.config";

/**
 * Servicio para gestión de contratos
 */

export interface Contract {
  id: number;
  nombre: string;
  activo: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface PagedResponse<T> {
  items: T[];
  total: number;
  page: number;
  per_page: number;
  has_more: boolean;
}

export interface ContractFilters {
  page?: number;
  pageSize?: number;
  sortField?: string;
  sortOrder?: "asc" | "desc";
}

export const contractService = {
  /**
   * Lista contratos con paginación
   * GET /api/v1/contract-projects
   */
  list: async (filters?: ContractFilters): Promise<PagedResponse<Contract>> => {
    try {
      const params = new URLSearchParams();

      if (filters?.page !== undefined) {
        params.append("page", String(filters.page + 1)); // Backend usa 1-indexed
      }
      if (filters?.pageSize) {
        params.append("per_page", String(filters.pageSize));
      }
      if (filters?.sortField) {
        params.append("sort_by", filters.sortField);
      }
      if (filters?.sortOrder) {
        params.append("sort_order", filters.sortOrder);
      }

      const response = await authApi.get<PagedResponse<Contract> | Contract[]>(
        `${CONTRACT_PROJECTS_ENDPOINTS.BASE}?${params.toString()}`
      );

      const data = response.data;

      // Si el backend devuelve un array directo, convertir a PagedResponse
      if (Array.isArray(data)) {
        return {
          items: data,
          total: data.length,
          page: 0,
          per_page: data.length,
          has_more: false,
        };
      }

      return data as PagedResponse<Contract>;
    } catch (error: any) {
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
        "Error al cargar los contratos"
      );
    }
  },

  /**
   * Obtiene un contrato por ID
   * GET /api/v1/contract-projects/:id
   */
  getById: async (id: number): Promise<Contract> => {
    try {
      const response = await authApi.get<Contract>(
        `${CONTRACT_PROJECTS_ENDPOINTS.BASE}${id}`
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "Error al cargar el contrato"
      );
    }
  },

  /**
   * Crea un nuevo contrato
   * POST /api/v1/contract-projects
   */
  create: async (data: Partial<Contract>): Promise<Contract> => {
    try {
      const response = await authApi.post<Contract>(
        CONTRACT_PROJECTS_ENDPOINTS.BASE,
        data
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "Error al crear el contrato"
      );
    }
  },

  /**
   * Actualiza un contrato existente
   * PATCH /api/v1/contract-projects/:id
   */
  update: async (id: number, data: Partial<Contract>): Promise<Contract> => {
    try {
      const response = await authApi.patch<Contract>(
        `${CONTRACT_PROJECTS_ENDPOINTS.BASE}${id}`,
        data
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "Error al actualizar el contrato"
      );
    }
  },

  /**
   * Elimina un contrato
   * DELETE /api/v1/contract-projects/:id
   */
  delete: async (id: number): Promise<void> => {
    try {
      await authApi.delete(`${CONTRACT_PROJECTS_ENDPOINTS.BASE}${id}`);
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "Error al eliminar el contrato"
      );
    }
  },
};
