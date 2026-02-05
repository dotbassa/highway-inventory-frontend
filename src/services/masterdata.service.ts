import { authApi } from "./auth.service";
import {
  MASTERDATA_ENDPOINTS,
  ELEMENT_TYPES_ENDPOINTS,
  MACRO_LOCATIONS_ENDPOINTS,
} from "../config/api.config";

/**
 * Servicio para gestión de datos maestros (Master Data)
 */
export interface MasterData {
  id: number;
  nombre: string;
  created_at?: string;
  updated_at?: string;
}

export const masterdataService = {
  /**
   * Obtiene todos los tipos de elementos
   * GET /api/v1/element-types
   */
  getElementTypes: async (): Promise<MasterData[]> => {
    try {
      const response = await authApi.get<MasterData[]>(
        ELEMENT_TYPES_ENDPOINTS.BASE
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch (error: any) {
      if (
        error.name === "AbortError" ||
        error.name === "CanceledError" ||
        error.code === "ERR_CANCELED"
      ) {
        throw error;
      }
      return [];
    }
  },

  /**
   * Obtiene todas las macrolocalizaciones
   * GET /api/v1/macro-locations/
   */
  getMacroLocations: async (): Promise<MasterData[]> => {
    try {
      const response = await authApi.get<MasterData[]>(
        MACRO_LOCATIONS_ENDPOINTS.BASE
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch (error: any) {
      if (
        error.name === "AbortError" ||
        error.name === "CanceledError" ||
        error.code === "ERR_CANCELED"
      ) {
        throw error;
      }
      return [];
    }
  },

  /**
   * Obtiene todos los datos maestros en una sola llamada
   * GET /api/v1/master-data/
   */
  getAll: async (): Promise<{
    element_types: MasterData[];
    macro_locations: MasterData[];
    contract_projects: MasterData[];
    installers: MasterData[];
  }> => {
    try {
      const response = await authApi.get<any>(MASTERDATA_ENDPOINTS.BASE);
      return {
        element_types: response.data?.element_types || [],
        macro_locations: response.data?.macro_locations || [],
        contract_projects: response.data?.contract_projects || [],
        installers: response.data?.installers || [],
      };
    } catch (error: any) {
      if (
        error.name === "AbortError" ||
        error.name === "CanceledError" ||
        error.code === "ERR_CANCELED"
      ) {
        throw error;
      }

      return {
        element_types: [],
        macro_locations: [],
        contract_projects: [],
        installers: [],
      };
    }
  },
};
