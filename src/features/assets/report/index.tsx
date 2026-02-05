import { useState } from "react";
import {
  ActivosReportTab,
  InstalladoresReportTab,
  KMZReportTab,
} from "./components";
import "./styles/index.css";

type ReportTab = "activos" | "instaladores" | "kmz";

export default function GenerateReportsPage() {
  const [activeTab, setActiveTab] = useState<ReportTab>("activos");

  return (
    <div className="reports-page" style={{ marginBottom: -420 }}>
      <div className="reports-tabs">
        <button
          className={`reports-tab ${activeTab === "activos" ? "active" : ""}`}
          onClick={() => setActiveTab("activos")}
        >
          Activos
        </button>
        <button
          className={`reports-tab ${
            activeTab === "instaladores" ? "active" : ""
          }`}
          onClick={() => setActiveTab("instaladores")}
        >
          Instaladores
        </button>
        <button
          className={`reports-tab ${activeTab === "kmz" ? "active" : ""}`}
          onClick={() => setActiveTab("kmz")}
        >
          KMZ
        </button>
      </div>

      <div className="reports-form-container">
        {activeTab === "activos" && <ActivosReportTab />}
        {activeTab === "instaladores" && <InstalladoresReportTab />}
        {activeTab === "kmz" && <KMZReportTab />}
      </div>
    </div>
  );
}
