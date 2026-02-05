import { authApi } from "./auth.service";
import { ELEMENT_TYPES_ENDPOINTS } from "../config/api.config";

/**
 * Servicio para gestión de tipos de elementos (Element Types)
 */

export interface ElementType {
    id: string;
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

export interface ElementTypeFilters {
    page?: number;
    per_page?: number;
    sortField?: string;
    sortOrder?: "asc" | "desc";
}

export const elementTypeService = {
    /**
     * Lista tipos de elementos con paginación
     * GET /api/asset-types
     */
    list: async (filters?: ElementTypeFilters): Promise<PagedResponse<ElementType>> => {
        try {
            const params = new URLSearchParams();

            if (filters?.page !== undefined) {
                params.append("page", String(filters.page + 1)); // Backend usa 1-indexed
            }
            if (filters?.per_page) {
                params.append("per_page", String(filters.per_page));
            }
            if (filters?.sortField) {
                params.append("sort_by", filters.sortField);
            }
            if (filters?.sortOrder) {
                params.append("sort_order", filters.sortOrder);
            }

            const response = await authApi.get<PagedResponse<ElementType> | ElementType[]>(
                `${ELEMENT_TYPES_ENDPOINTS.BASE}?${params.toString()}`
            );

            const data = response.data;

            // Si el backend devuelve un array directo, convertir a PagedResponse
            if (Array.isArray(data)) {
                return {
                    items: data,
                    total: data.length,
                    page: 1,
                    per_page: data.length,
                    has_more: false,
                };
            }

            return data as PagedResponse<ElementType>;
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
                "Error al cargar los tipos de elementos"
            );
        }
    },

    /**
     * Obtiene un tipo de elemento por ID
     * GET /api/asset-types/:id
     */
    getById: async (id: string): Promise<ElementType> => {
        try {
            const response = await authApi.get<ElementType>(
                `${ELEMENT_TYPES_ENDPOINTS.BASE}${id}`
            );
            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al cargar el tipo de elemento"
            );
        }
    },

    /**
     * Crea un nuevo tipo de elemento
     * POST /api/asset-types/
     */
    create: async (data: Partial<ElementType>): Promise<ElementType> => {
        try {
            const response = await authApi.post<ElementType>(
                ELEMENT_TYPES_ENDPOINTS.BASE,
                data
            );
            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al crear el tipo de elemento"
            );
        }
    },

    /**
     * Actualiza un tipo de elemento existente
     * PUT /api/asset-types/:id
     */
    update: async (id: string, data: Partial<ElementType>): Promise<ElementType> => {
        try {
            const response = await authApi.patch<ElementType>(
                `${ELEMENT_TYPES_ENDPOINTS.BASE}${id}`,
                data
            );
            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al actualizar el tipo de elemento"
            );
        }
    },

    /**
     * Elimina un tipo de elemento
     * DELETE /api/asset-types/:id
     */
    delete: async (id: string): Promise<void> => {
        try {
            await authApi.delete(`${ELEMENT_TYPES_ENDPOINTS.BASE}${id}`);
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al eliminar el tipo de elemento"
            );
        }
    },
};
