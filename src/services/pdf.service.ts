import { authApi } from './auth.service'
import { PDF_ENDPOINTS } from '../config/api.config'

export const pdfService = {
  // Generar PDF (estandarizado con authApi como report.service.ts)
  async generatePdf(): Promise<Blob> {
    const response = await authApi.get(PDF_ENDPOINTS.GENERATE, {
      responseType: 'blob',
    })
    return response.data
  },
}
