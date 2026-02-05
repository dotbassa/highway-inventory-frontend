import { authApi } from "./auth.service";
import { INSTALLERS_ENDPOINTS } from "../config/api.config";

/**
 * Servicio para gestión de instaladores
 */

export interface Installer {
    id: number;
    rut: string;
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

export interface InstallerFilters {
    page?: number;
    per_page?: number;
    sortField?: string;
    sortOrder?: "asc" | "desc";
}

export const installerService = {
    /**
     * Lista instaladores con paginación
     * GET /api/v1/installers
     */
    list: async (filters?: InstallerFilters): Promise<PagedResponse<Installer>> => {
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

            const response = await authApi.get<PagedResponse<Installer> | Installer[]>(
                `${INSTALLERS_ENDPOINTS.BASE}?${params.toString()}`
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

            return data as PagedResponse<Installer>;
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
                "Error al cargar los instaladores"
            );
        }
    },

    /**
     * Obtiene un instalador por ID
     * GET /api/v1/installers/:id
     */
    getById: async (id: number): Promise<Installer> => {
        try {
            const response = await authApi.get<Installer>(
                `${INSTALLERS_ENDPOINTS.BASE}${id}`
            );
            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al cargar el instalador"
            );
        }
    },

    /**
     * Obtiene un instalador por RUT
     * GET /api/v1/installers/rut/:rut
     */
    getByRut: async (rut: string): Promise<Installer> => {
        try {
            const response = await authApi.get<Installer>(
                INSTALLERS_ENDPOINTS.BY_RUT(rut)
            );
            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al buscar el instalador"
            );
        }
    },

    /**
     * Crea un nuevo instalador
     * POST /api/v1/installers/
     */
    create: async (data: { rut: string; nombre: string; activo?: boolean }): Promise<Installer> => {
        try {
            const response = await authApi.post<Installer>(
                INSTALLERS_ENDPOINTS.BASE,
                {
                    rut: data.rut,
                    nombre: data.nombre,
                    activo: data.activo ?? true, // Por defecto true
                }
            );
            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al crear el instalador"
            );
        }
    },

    /**
     * Actualiza un instalador existente
     * PATCH /api/v1/installers/:id
     */
    update: async (id: number, data: Partial<Installer>): Promise<Installer> => {
        try {
            const response = await authApi.patch<Installer>(
                `${INSTALLERS_ENDPOINTS.BASE}${id}`,
                data
            );
            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al actualizar el instalador"
            );
        }
    },

    /**
     * Elimina un instalador
     * DELETE /api/v1/installers/:id
     */
    delete: async (id: number): Promise<void> => {
        try {
            await authApi.delete(`${INSTALLERS_ENDPOINTS.BASE}${id}`);
        } catch (error: any) {
            throw new Error(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                error.message ||
                "Error al eliminar el instalador"
            );
        }
    },
};
