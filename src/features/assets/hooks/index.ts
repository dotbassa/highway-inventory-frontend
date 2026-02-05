/**
 * Hooks personalizados para Assets
 */

import { useEffect, useRef, useState } from "react";
import { contractService } from "../../../services/contract.service";
import { masterdataService } from "../../../services/masterdata.service";
import type { MasterItem } from "../types";

export { useHorizontalScroll } from "./useHorizontalScroll";

export function useAssets() {}

/**
 * useContracts
 * Hook ligero para cargar solo contratos
 * Ideal para selectores y filtros que solo necesitan contratos
 */
export function useContracts() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [contracts, setContracts] = useState<MasterItem[]>([]);

  // Refs para control de requests
  const loadingRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Prevenir múltiples llamadas simultáneas
    if (loadingRef.current) {
      return;
    }

    // Cancelar request anterior si existe
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Crear nuevo AbortController
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const loadContracts = async () => {
      try {
        loadingRef.current = true;
        setLoading(true);
        setError(null);

        // Cargar solo contratos
        const contractsData = await contractService.list();

        // Verificar si la request fue cancelada
        if (controller.signal.aborted) {
          return;
        }

        // Convertir a MasterItem format
        const contractsArray = contractsData.items.map((c) => ({
          id: c.id,
          nombre: c.nombre,
        }));

        setContracts(contractsArray);
      } catch (err: any) {
        // Ignorar errores de cancelación (son normales)
        if (
          err.name === "AbortError" ||
          err.name === "CanceledError" ||
          err.code === "ERR_CANCELED"
        ) {
          return;
        }

        setError(err?.message ?? "Error cargando contratos");
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };

    loadContracts();
  }, []);

  return { loading, error, contracts };
}

/**
 * useElementTypes
 * Hook ligero para cargar solo tipos de elementos
 * Ideal para selectores y filtros que solo necesitan element types
 */
export function useElementTypes() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [elementTypes, setElementTypes] = useState<MasterItem[]>([]);

  // Refs para control de requests
  const loadingRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Prevenir múltiples llamadas simultáneas
    if (loadingRef.current) {
      return;
    }

    // Cancelar request anterior si existe
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Crear nuevo AbortController
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const loadElementTypes = async () => {
      try {
        loadingRef.current = true;
        setLoading(true);
        setError(null);

        // Cargar todos los catálogos maestros (necesitamos element_types)
        const allData = await masterdataService.getAll();

        // Verificar si la request fue cancelada
        if (controller.signal.aborted) {
          return;
        }

        // Convertir a MasterItem format
        const elementsArray = (allData.element_types || []).map((e: any) => ({
          id: e.id,
          nombre: e.nombre,
        }));

        setElementTypes(elementsArray);
      } catch (err: any) {
        // Ignorar errores de cancelación (son normales)
        if (
          err.name === "AbortError" ||
          err.name === "CanceledError" ||
          err.code === "ERR_CANCELED"
        ) {
          return;
        }

        setError(err?.message ?? "Error cargando tipos de elementos");
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };

    loadElementTypes();
  }, []);

  return { loading, error, elementTypes };
}

/**
 * useMasters
 * Hook completo para cargar todos los catálogos maestros en UNA SOLA llamada
 * Usa el endpoint /api/v1/master-data/ que devuelve contracts, elements y macros
 * Ideal para formularios complejos que necesitan múltiples catálogos
 *
 * @param enabled - Si es false, no carga los datos hasta que sea true
 */
export function useMasters(enabled: boolean = true) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [contracts, setContracts] = useState<MasterItem[]>([]);
  const [elements, setElements] = useState<MasterItem[]>([]);
  const [macros, setMacros] = useState<MasterItem[]>([]);
  const [installers, setInstallers] = useState<MasterItem[]>([]);

  // Refs para control de requests
  const loadingRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Si enabled es false, no cargar nada
    if (!enabled) {
      return;
    }

    // Prevenir múltiples llamadas simultáneas
    if (loadingRef.current) {
      return;
    }

    // Cancelar request anterior si existe
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Crear nuevo AbortController
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const loadMasters = async () => {
      try {
        loadingRef.current = true;
        setLoading(true);
        setError(null);

        // Cargar todos los catálogos en UNA SOLA llamada
        const allData = await masterdataService.getAll();

        // Convertir a MasterItem format
        const contractsArray = (allData.contract_projects || []).map(
          (c: any) => ({
            id: c.id,
            nombre: c.nombre,
          }),
        );

        const elementsArray = (allData.element_types || []).map((e: any) => ({
          id: e.id,
          nombre: e.nombre,
        }));

        const macrosArray = (allData.macro_locations || []).map((m: any) => ({
          id: m.id,
          nombre: m.nombre,
        }));

        const installersArray = (allData.installers || []).map((i: any) => ({
          id: i.id,
          nombre: i.nombre,
        }));

        setContracts(contractsArray);
        setElements(elementsArray);
        setMacros(macrosArray);
        setInstallers(installersArray);
      } catch (err: any) {
        // Ignorar errores de cancelación (son normales)
        if (
          err.name === "AbortError" ||
          err.name === "CanceledError" ||
          err.code === "ERR_CANCELED"
        ) {
          return;
        }

        setError(err?.message ?? "Error cargando catálogos");
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };

    loadMasters();

    // Cleanup al desmontar
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [enabled]);

  return { loading, error, contracts, elements, macros, installers };
}

/**
 * useDebounce
 * Hook para debounce de valores (ej: search input)
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);
  const timeout = useRef<number | null>(null);

  useEffect(() => {
    if (timeout.current) window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setDebounced(value), delay);
    return () => {
      if (timeout.current) window.clearTimeout(timeout.current);
    };
  }, [value, delay]);

  return debounced;
}

/**
 * useDragScroll
 * Hook para habilitar drag-to-scroll en un elemento
 */
export function useDragScroll(
  selector: string = ".MuiDataGrid-virtualScroller",
) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = scrollRef.current?.querySelector(selector);
    if (!slider) return;

    let isDown = false;
    let startX: number;
    let scrollLeft: number;

    const handleMouseDown = (e: Event) => {
      const mouseEvent = e as unknown as MouseEvent;
      const target = mouseEvent.target as HTMLElement;

      // Solo activar si se hace clic en el área de scroll, no en botones/inputs
      if (
        target.closest("button") ||
        target.closest("input") ||
        target.closest("a")
      ) {
        return;
      }

      isDown = true;
      slider.classList.add("active");
      startX = mouseEvent.pageX - slider.getBoundingClientRect().left;
      scrollLeft = slider.scrollLeft;
    };

    const handleMouseLeave = () => {
      isDown = false;
      slider.classList.remove("active");
    };

    const handleMouseUp = () => {
      isDown = false;
      slider.classList.remove("active");
    };

    const handleMouseMove = (e: Event) => {
      if (!isDown) return;
      const mouseEvent = e as unknown as MouseEvent;
      mouseEvent.preventDefault();
      const x = mouseEvent.pageX - slider.getBoundingClientRect().left;
      const walk = (x - startX) * 1.5; // Multiplicador para velocidad
      slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener("mousedown", handleMouseDown);
    slider.addEventListener("mouseleave", handleMouseLeave);
    slider.addEventListener("mouseup", handleMouseUp);
    slider.addEventListener("mousemove", handleMouseMove);

    return () => {
      slider.removeEventListener("mousedown", handleMouseDown);
      slider.removeEventListener("mouseleave", handleMouseLeave);
      slider.removeEventListener("mouseup", handleMouseUp);
      slider.removeEventListener("mousemove", handleMouseMove);
    };
  }, [selector]);

  return scrollRef;
}
