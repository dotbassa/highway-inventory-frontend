import { useState } from "react";
import { FileSpreadsheet, Calendar } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Input } from "../../../../components/ui";
import { reportService } from "../../../../services/report.service";
import { ContractSelector } from ".";
import type { AssetsReportRequest } from "../types";

export default function InstalladoresReportTab() {
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [formData, setFormData] = useState<AssetsReportRequest>({
    contract_name: "",
    fecha_desde: "",
    fecha_hasta: "",
    include_photos: false,
  });

  const isFormValid =
    formData.contract_name.trim() !== "" &&
    formData.fecha_desde !== "" &&
    formData.fecha_hasta !== "";

  const handleInputChange = (
    field: keyof AssetsReportRequest,
    value: string | boolean,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const formatDateToISO = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toISOString();
  };

  const validateDateRange = (desde: string, hasta: string): boolean => {
    const desdeDate = new Date(desde);
    const hastaDate = new Date(hasta);
    const diffHours =
      (hastaDate.getTime() - desdeDate.getTime()) / (1000 * 60 * 60);

    if (diffHours < 0) {
      toast.error('La fecha "hasta" debe ser posterior a la fecha "desde"');
      return false;
    }

    return true;
  };

  const handleGenerateReport = async () => {
    try {
      setIsLoading(true);
      setStatusMessage("Iniciando generación del reporte...");

      if (!validateDateRange(formData.fecha_desde, formData.fecha_hasta)) {
        setIsLoading(false);
        setStatusMessage("");
        return;
      }

      const request: AssetsReportRequest = {
        contract_name: formData.contract_name.trim(),
        fecha_desde: formatDateToISO(formData.fecha_desde),
        fecha_hasta: formatDateToISO(formData.fecha_hasta),
        include_photos: false,
      };

      toast.loading("Iniciando generación del reporte...", {
        id: "report-loading",
      });

      // 1. Iniciar generación del reporte (respuesta inmediata)
      const { task_id } = await reportService.generateInstallersExcel(request);

      setStatusMessage("Generando reporte, puede tardar varios minutos...");
      toast.loading("Generando reporte, puede tardar varios minutos...", {
        id: "report-loading",
      });

      // 2. Esperar a que el reporte esté listo (polling automático)
      await reportService.pollReportUntilReady(task_id, (message) => {
        setStatusMessage(message);
      });

      // 3. Descargar el archivo
      setStatusMessage("Reporte listo, descargando...");
      toast.loading("Reporte listo, descargando...", { id: "report-loading" });

      const { blob, filename } = await reportService.downloadReport(
        task_id,
        "instaladores",
      );

      reportService.downloadBlob(blob, filename);

      setStatusMessage("¡Descarga completa!");
      toast.success("¡Reporte generado y descargado exitosamente!", {
        id: "report-loading",
      });

      // Limpiar mensaje después de 3 segundos
      setTimeout(() => {
        setStatusMessage("");
      }, 3000);
    } catch (error: any) {
      setStatusMessage("");
      toast.error(error.message || "Error al generar el reporte", {
        id: "report-loading",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="reports-form" onSubmit={(e) => e.preventDefault()}>
      <ContractSelector
        value={formData.contract_name}
        onChange={(contractName) =>
          handleInputChange("contract_name", contractName)
        }
        disabled={isLoading}
      />

      <Input
        label="Fecha Desde"
        type="datetime-local"
        value={formData.fecha_desde}
        onChange={(e) => handleInputChange("fecha_desde", e.target.value)}
        icon={<Calendar size={20} />}
        disabled={isLoading}
        required
      />

      <Input
        label="Fecha Hasta"
        type="datetime-local"
        value={formData.fecha_hasta}
        onChange={(e) => handleInputChange("fecha_hasta", e.target.value)}
        icon={<Calendar size={20} />}
        disabled={isLoading}
        required
      />

      {statusMessage && (
        <div
          style={{
            padding: "12px",
            backgroundColor: isLoading ? "#e3f2fd" : "#e8f5e9",
            borderRadius: "8px",
            color: isLoading ? "#1976d2" : "#2e7d32",
            fontSize: "14px",
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          {isLoading ? "🔄" : "✅"} {statusMessage}
        </div>
      )}

      <Button
        onClick={handleGenerateReport}
        disabled={!isFormValid || isLoading}
        isLoading={isLoading}
        fullWidth
      >
        <FileSpreadsheet size={20} />
        Generar Reporte Excel
      </Button>
    </form>
  );
}
