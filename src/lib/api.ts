import axios from "axios";
import { API_BASE_URL } from "../config/api.config";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true, // Permite cookies httpOnly desde el backend
  timeout: 30000, // Timeout de 30 segundos para prevenir hanging requests
});

export function handleApiError(e: any): never {
  const msg = e?.response?.data?.detail || e?.message || "API error";
  throw new Error(msg);
}
