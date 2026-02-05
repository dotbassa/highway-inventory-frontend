import { authApi } from "./auth.service";
import { ASSETS_ENDPOINTS } from "../config/api.config";
import type { AssetsReportRequest } from "../features/assets/report/types";

export const reportService = {
  generateAssetsExcel: async (
    request: AssetsReportRequest,
  ): Promise<{ task_id: string; status: string; message: string }> => {
    try {
      const response = await authApi.post(
        ASSETS_ENDPOINTS.REPORTS_EXCEL,
        request,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      return response.data; // { task_id, status, message }
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Error iniciando la generación del reporte",
      );
    }
  },

  generateInstallersExcel: async (
    request: AssetsReportRequest,
  ): Promise<{ task_id: string; status: string; message: string }> => {
    try {
      const response = await authApi.post(
        ASSETS_ENDPOINTS.REPORTS_EXCEL_INSTALLERS,
        request,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      return response.data; // { task_id, status, message }
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Error iniciando la generación del reporte",
      );
    }
  },

  checkReportStatus: async (
    taskId: string,
  ): Promise<{ task_id: string; status: string; message: string }> => {
    try {
      const response = await authApi.get(
        ASSETS_ENDPOINTS.REPORTS_EXCEL_STATUS(taskId),
      );

      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Error verificando el estado del reporte",
      );
    }
  },

  downloadReport: async (
    taskId: string,
    reportType: "activos" | "instaladores" = "activos",
  ): Promise<{ blob: Blob; filename: string }> => {
    try {
      const response = await authApi.get(
        ASSETS_ENDPOINTS.REPORTS_EXCEL_DOWNLOAD(taskId),
        {
          responseType: "blob",
          headers: {
            Accept:
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          },
        },
      );

      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const timestamp = `${year}${month}${day}`;

      const reportPrefix =
        reportType === "instaladores"
          ? "Reporte_Instaladores"
          : "Reporte_Activos";
      const filename = `${reportPrefix}_${timestamp}.xlsx`;

      return { blob: response.data, filename };
    } catch (error: any) {
      // Si es 425 (Too Early), lo dejamos pasar para que polling reintente
      if (error.response?.status === 425) {
        throw new Error("REPORT_NOT_READY");
      }

      // Si es 429 (Rate Limited), reintentar después de un tiempo
      if (error.response?.status === 429) {
        throw new Error("RATE_LIMITED");
      }

      if (error.response?.data instanceof Blob) {
        const text = await error.response.data.text();
        try {
          const json = JSON.parse(text);
          throw new Error(
            json.detail || json.message || "Error descargando el reporte",
          );
        } catch {
          throw new Error("Error descargando el reporte");
        }
      }

      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Error descargando el reporte",
      );
    }
  },

  pollReportUntilReady: async (
    taskId: string,
    onProgress?: (message: string) => void,
  ): Promise<void> => {
    const maxAttempts = 30; // 30 minutos (30 * 60s)
    let attempts = 0;

    return new Promise((resolve, reject) => {
      const interval = setInterval(async () => {
        attempts++;

        try {
          const { status, message } =
            await reportService.checkReportStatus(taskId);

          // Actualizar UI si se proporciona callback
          if (onProgress) {
            onProgress(message);
          }

          if (status === "completed") {
            clearInterval(interval);
            resolve();
          } else if (status === "failed") {
            clearInterval(interval);
            reject(new Error(message || "Error al generar el reporte"));
          } else if (attempts >= maxAttempts) {
            clearInterval(interval);
            reject(
              new Error(
                "El reporte está tardando demasiado. Por favor intente más tarde.",
              ),
            );
          }
          // Si status === "pending", continúa esperando
        } catch (error: any) {
          clearInterval(interval);
          reject(error);
        }
      }, 60000); // Poll cada 60 segundos (1 minuto)
    });
  },

  generateKMZReport: async (
    request?: AssetsReportRequest,
    excelFile?: File,
  ): Promise<{ blob: Blob; filename: string }> => {
    try {
      const formData = new FormData();

      if (request) {
        formData.append("report_request", JSON.stringify(request));
      } else if (excelFile) {
        formData.append("excel_file", excelFile);
      }

      const response = await authApi.post(
        ASSETS_ENDPOINTS.REPORTS_KMZ,
        formData,
        {
          responseType: "blob",
          headers: {
            Accept: "application/vnd.google-earth.kmz",
          },
        },
      );

      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const timestamp = `${year}${month}${day}`;

      const filename = `KMZ_${timestamp}.kmz`;
      return { blob: response.data, filename };
    } catch (error: any) {
      if (error.response?.data instanceof Blob) {
        const text = await error.response.data.text();
        try {
          const json = JSON.parse(text);
          throw new Error(
            json.detail || json.message || "Error generando el reporte",
          );
        } catch {
          throw new Error("Error generando el reporte");
        }
      }

      throw new Error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Error generando el reporte",
      );
    }
  },

  downloadBlob: (blob: Blob, filename: string) => {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },
};
