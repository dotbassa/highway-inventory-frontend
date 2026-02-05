import { useState } from "react";
import { FileSpreadsheet, Calendar, Upload, X, RotateCcw } from "lucide-react";
import toast from "react-hot-toast";
import { Button, Input } from "../../../../components/ui";
import { reportService } from "../../../../services/report.service";
import { ContractSelector, ElementTypeSelectorForReport } from ".";
import type { AssetsReportRequest } from "../types";

export default function KMZReportTab() {
  const [isLoading, setIsLoading] = useState(false);
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [formData, setFormData] = useState<AssetsReportRequest>({
    contract_name: "",
    fecha_desde: "",
    fecha_hasta: "",
    include_photos: false,
    element_type: "",
  });

  const hasFormData =
    formData.contract_name.trim() !== "" ||
    formData.fecha_desde !== "" ||
    formData.fecha_hasta !== "" ||
    !!(formData.element_type && formData.element_type.trim() !== "");

  const isFormValid =
    excelFile !== null ||
    (formData.contract_name.trim() !== "" &&
      formData.fecha_desde !== "" &&
      formData.fecha_hasta !== "");

  const isFieldDisabled = excelFile !== null;
  const isDropzoneDisabled = hasFormData;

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

  const handleFileSelect = (file: File) => {
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
    ];

    if (
      !validTypes.includes(file.type) &&
      !file.name.endsWith(".xlsx") &&
      !file.name.endsWith(".xls")
    ) {
      toast.error(
        "Por favor selecciona un archivo Excel válido (.xlsx o .xls)",
      );
      return;
    }

    setExcelFile(file);
    toast.success(`Archivo "${file.name}" cargado correctamente`);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleRemoveFile = () => {
    setExcelFile(null);
    toast.success("Archivo eliminado");
  };

  const handleClearForm = () => {
    setFormData({
      contract_name: "",
      fecha_desde: "",
      fecha_hasta: "",
      include_photos: false,
      element_type: "",
    });
    toast.success("Formulario limpiado");
  };

  const handleGenerateReport = async () => {
    try {
      setIsLoading(true);

      toast.loading("Generando reporte KMZ...", { id: "report-loading" });

      let result;

      if (excelFile) {
        result = await reportService.generateKMZReport(undefined, excelFile);
      } else {
        if (!validateDateRange(formData.fecha_desde, formData.fecha_hasta)) {
          return;
        }

        const request: AssetsReportRequest = {
          contract_name: formData.contract_name.trim(),
          fecha_desde: formatDateToISO(formData.fecha_desde),
          fecha_hasta: formatDateToISO(formData.fecha_hasta),
          include_photos: false,
        };

        // Solo agregar element_type si tiene un valor
        if (formData.element_type && formData.element_type.trim() !== "") {
          request.element_type = formData.element_type.trim();
        }

        result = await reportService.generateKMZReport(request);
      }

      const { blob, filename } = result;
      reportService.downloadBlob(blob, filename);

      toast.success("¡Reporte generado exitosamente!", {
        id: "report-loading",
      });
    } catch (error: any) {
      toast.error(error.message || "Error al generar el reporte", {
        id: "report-loading",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="reports-form" onSubmit={(e) => e.preventDefault()}>
      <div className="reports-file-upload-section">
        {!excelFile ? (
          <>
            <div
              className={`reports-dropzone ${isDragging ? "dragging" : ""} ${
                isDropzoneDisabled ? "disabled" : ""
              }`}
              onDragOver={isDropzoneDisabled ? undefined : handleDragOver}
              onDragLeave={isDropzoneDisabled ? undefined : handleDragLeave}
              onDrop={isDropzoneDisabled ? undefined : handleDrop}
              onClick={
                isDropzoneDisabled
                  ? undefined
                  : () => document.getElementById("excel-file-input")?.click()
              }
              style={{
                cursor: isDropzoneDisabled ? "not-allowed" : "pointer",
                opacity: isDropzoneDisabled ? 0.5 : 1,
              }}
            >
              <Upload size={48} className="reports-dropzone-icon" />
              <p className="reports-dropzone-text">
                {isDropzoneDisabled
                  ? "Limpia el formulario para subir un archivo"
                  : "Arrastra un archivo Excel aquí o haz clic para seleccionar"}
              </p>
              <p className="reports-dropzone-hint">
                {isDropzoneDisabled ? "" : "Formatos soportados: .xlsx"}
              </p>
              <input
                id="excel-file-input"
                type="file"
                accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                onChange={handleFileInputChange}
                style={{ display: "none" }}
                disabled={isLoading || isDropzoneDisabled}
              />
            </div>
          </>
        ) : (
          <div className="reports-file-preview">
            <div className="reports-file-info">
              <FileSpreadsheet size={24} className="reports-file-icon" />
              <div className="reports-file-details">
                <span className="reports-file-name">{excelFile.name}</span>
                <span className="reports-file-size">
                  {(excelFile.size / 1024).toFixed(2)} KB
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRemoveFile}
              className="reports-file-remove"
              disabled={isLoading}
              title="Eliminar archivo"
            >
              <X size={20} />
            </button>
          </div>
        )}

        <div className="reports-section-divider">
          <span>O completa el formulario</span>
        </div>
      </div>

      {hasFormData && (
        <button type="button" onClick={handleClearForm} disabled={isLoading}>
          <RotateCcw size={14} />
          <span>Limpiar formulario</span>
        </button>
      )}

      <ContractSelector
        value={formData.contract_name}
        onChange={(contractName) =>
          handleInputChange("contract_name", contractName)
        }
        disabled={isLoading || isFieldDisabled}
      />

      <ElementTypeSelectorForReport
        value={formData.element_type || ""}
        onChange={(elementTypeName) =>
          handleInputChange("element_type", elementTypeName)
        }
        disabled={isLoading || isFieldDisabled}
      />

      <Input
        label="Fecha Desde"
        type="datetime-local"
        value={formData.fecha_desde}
        onChange={(e) => handleInputChange("fecha_desde", e.target.value)}
        icon={<Calendar size={20} />}
        disabled={isLoading || isFieldDisabled}
        required={!excelFile}
      />

      <Input
        label="Fecha Hasta"
        type="datetime-local"
        value={formData.fecha_hasta}
        onChange={(e) => handleInputChange("fecha_hasta", e.target.value)}
        icon={<Calendar size={20} />}
        disabled={isLoading || isFieldDisabled}
        required={!excelFile}
      />

      <Button
        onClick={handleGenerateReport}
        disabled={!isFormValid || isLoading}
        isLoading={isLoading}
        fullWidth
      >
        <FileSpreadsheet size={20} />
        Generar Reporte KMZ
      </Button>
    </form>
  );
}
