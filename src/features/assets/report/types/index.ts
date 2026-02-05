export interface AssetsReportRequest {
  contract_name: string;
  fecha_desde: string; // ISO 8601 format with timezone
  fecha_hasta: string; // ISO 8601 format with timezone
  include_photos?: boolean;
  element_type?: string; // Optional: Element type name to filter assets
  asset_status?: string; // Optional: Asset status to filter assets
}
